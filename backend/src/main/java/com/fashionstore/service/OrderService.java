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
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final DiscountCodeService discountCodeService;
    
    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }
    
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }
    
    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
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
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return orderRepository.save(order);
    }
}

