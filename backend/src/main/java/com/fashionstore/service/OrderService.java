package com.fashionstore.service;

import com.fashionstore.dto.OrderRequest;
import com.fashionstore.entity.Order;
import com.fashionstore.entity.OrderItem;
import com.fashionstore.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final DiscountCodeService discountCodeService;
    private final CharityFundService charityFundService;
    
    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }
    
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
    
    public Order getOrderById(Long id) {
        return orderRepository.findByIdWithItems(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
    
    @Transactional
    public Order createOrder(Long userId, OrderRequest request) {
        Order order = new Order();
        order.setUserId(userId);
        order.setCustomerName(request.getName());
        order.setCustomerPhone(request.getPhone());
        order.setCustomerEmail(request.getEmail());
        order.setCustomerAddress(request.getAddress());
        order.setNote(request.getNote());
        
        // Calculate subtotal
        BigDecimal subtotal = request.getItems().stream()
                .map(item -> item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        order.setSubtotal(subtotal);
        
        // Calculate shipping
        BigDecimal shippingFee = subtotal.compareTo(new BigDecimal("500000")) >= 0 
                ? BigDecimal.ZERO 
                : new BigDecimal("30000");
        order.setShippingFee(shippingFee);
        
        // Apply discount if code provided
        BigDecimal discountAmount = BigDecimal.ZERO;
        if (request.getDiscountCode() != null && !request.getDiscountCode().isEmpty()) {
            discountAmount = discountCodeService.calculateDiscount(
                    request.getDiscountCode(), 
                    subtotal, 
                    userId
            );
            order.setDiscountCode(request.getDiscountCode());
        }
        order.setDiscountAmount(discountAmount);
        
        // Calculate total
        BigDecimal total = subtotal.add(shippingFee).subtract(discountAmount);
        order.setTotal(total);
        
        // Save order first
        Order savedOrder = orderRepository.save(order);
        
        // Create order items
        List<OrderItem> orderItems = request.getItems().stream()
                .map(itemReq -> {
                    OrderItem item = new OrderItem();
                    item.setOrder(savedOrder);
                    item.setProductId(itemReq.getProductId());
                    item.setProductName(itemReq.getProductName());
                    item.setProductImage(itemReq.getProductImage());
                    item.setSelectedSize(itemReq.getSelectedSize());
                    item.setPrice(itemReq.getPrice());
                    item.setQuantity(itemReq.getQuantity());
                    return item;
                })
                .collect(Collectors.toList());
        
        savedOrder.setItems(orderItems);
        
        return orderRepository.save(savedOrder);
    }
    
    @Transactional
    public Order updateOrderStatus(Long id, String status) {
        System.out.println("OrderService.updateOrderStatus called for ID: " + id);
        
        // Try with JOIN FETCH first
        Optional<Order> orderOpt = orderRepository.findByIdWithItems(id);
        
        // Fallback to regular findById if JOIN FETCH fails
        if (!orderOpt.isPresent()) {
            System.out.println("findByIdWithItems returned empty, trying findById...");
            orderOpt = orderRepository.findById(id);
        }
        
        Order order = orderOpt.orElseThrow(() -> new RuntimeException("Order not found with ID: " + id));
        
        System.out.println("Found order: " + order.getId() + ", current status: " + order.getStatus());
        
        String oldStatus = order.getStatus();
        System.out.println("🔄 Changing order #" + order.getId() + " status: " + oldStatus + " → " + status);
        
        order.setStatus(status);
        Order saved = orderRepository.save(order);
        
        System.out.println("✅ Order saved with new status: " + saved.getStatus());
        
        // ===== XỬ LÝ QUỸ TỪ THIỆN =====
        try {
            boolean wasDelivered = "Đã giao hàng".equals(oldStatus);
            boolean isDelivered = "Đã giao hàng".equals(status);
            
            System.out.println("📊 Charity check - Was delivered: " + wasDelivered + ", Is delivered: " + isDelivered);
            
            if (!wasDelivered && isDelivered) {
                // Chuyển SANG "Đã giao hàng" -> THÊM vào quỹ
                System.out.println("💰 ADDING to charity fund...");
                charityFundService.contributeFromOrder(saved.getId(), saved.getTotal(), saved.getCreatedAt());
            } 
            else if (wasDelivered && !isDelivered) {
                // Chuyển TỪ "Đã giao hàng" sang khác -> XÓA khỏi quỹ
                System.out.println("🗑️ REMOVING from charity fund...");
                charityFundService.removeContributionByOrderId(saved.getId());
            }
            else {
                System.out.println("ℹ️ No charity fund changes needed");
            }
        } catch (Exception e) {
            System.err.println("❌ Error handling charity fund: " + e.getMessage());
            e.printStackTrace();
        }
        
        // Fetch again with items to return complete object
        return orderRepository.findByIdWithItems(saved.getId())
                .orElse(saved);
    }
    
    @Transactional
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
    
    public Long getTotalOrdersCount() {
        return orderRepository.count();
    }
    
    public Long getPendingOrdersCount() {
        return (long) orderRepository.findByStatus("Đang xử lý").size();
    }
    
    public BigDecimal getTotalRevenue() {
        List<Order> completedOrders = orderRepository.findByStatus("Đã giao hàng");
        return completedOrders.stream()
                .map(Order::getTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
    
    public List<Order> getRecentOrders(int limit) {
        List<Order> allOrders = orderRepository.findAllByOrderByCreatedAtDesc();
        return allOrders.stream()
                .limit(limit)
                .collect(Collectors.toList());
    }
}









