package com.fashionstore.controller;

import com.fashionstore.dto.ProductDTO;
import com.fashionstore.entity.ContactMessage;
import com.fashionstore.entity.DiscountCode;
import com.fashionstore.entity.Order;
import com.fashionstore.entity.Review;
import com.fashionstore.entity.User;
import com.fashionstore.service.*;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    
    private final ProductService productService;
    private final OrderService orderService;
    private final UserService userService;
    private final DiscountCodeService discountCodeService;
    private final ContactMessageService contactMessageService;
    private final ReviewService reviewService;
    private final ChatService chatService;
    
    // Dashboard Statistics
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalOrders", orderService.getTotalOrdersCount());
        stats.put("pendingOrders", orderService.getPendingOrdersCount());
        stats.put("totalRevenue", orderService.getTotalRevenue());
        stats.put("totalUsers", userService.getTotalUsersCount());
        stats.put("unreadMessages", chatService.getUnreadCount());
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/dashboard/recent-orders")
    public ResponseEntity<List<Order>> getRecentOrders() {
        return ResponseEntity.ok(orderService.getRecentOrders(10));
    }
    
    // Products Management
    @PostMapping("/products")
    public ResponseEntity<ProductDTO> createProduct(@RequestBody ProductDTO productDTO) {
        return ResponseEntity.ok(productService.createProduct(productDTO));
    }
    
    @PutMapping("/products/{id}")
    public ResponseEntity<ProductDTO> updateProduct(@PathVariable Long id, @RequestBody ProductDTO productDTO) {
        return ResponseEntity.ok(productService.updateProduct(id, productDTO));
    }
    
    @DeleteMapping("/products/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok().build();
    }
    
    @PatchMapping("/products/{id}/sale-price")
    public ResponseEntity<ProductDTO> setSalePrice(@PathVariable Long id, @RequestBody Map<String, BigDecimal> request) {
        return ResponseEntity.ok(productService.setSalePrice(id, request.get("salePrice")));
    }
    
    // Orders Management
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
    
    @GetMapping("/orders/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }
    
    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> request) {
        try {
            String status = request.get("status");
            if (status == null || status.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Status is required"));
            }
            
            System.out.println("=== UPDATE ORDER STATUS ===");
            System.out.println("Order ID: " + id);
            System.out.println("New Status: " + status);
            
            Order updated = orderService.updateOrderStatus(id, status);
            
            System.out.println("Update successful!");
            System.out.println("Returned order ID: " + updated.getId());
            System.out.println("Returned status: " + updated.getStatus());
            System.out.println("Items count: " + (updated.getItems() != null ? updated.getItems().size() : 0));
            
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            System.err.println("=== UPDATE ORDER ERROR ===");
            System.err.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }
    
    @DeleteMapping("/orders/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return ResponseEntity.ok().build();
    }
    
    // Users Management
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    
    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }
    
    @PatchMapping("/users/{id}/role")
    public ResponseEntity<User> updateUserRole(@PathVariable Long id, @RequestBody Map<String, String> request) {
        return ResponseEntity.ok(userService.updateUserRole(id, request.get("role")));
    }
    
    @PatchMapping("/users/{id}/active")
    public ResponseEntity<User> toggleUserActive(@PathVariable Long id, @RequestBody Map<String, Boolean> request) {
        return ResponseEntity.ok(userService.toggleUserActive(id, request.get("isActive")));
    }
    
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok().build();
    }
    
    // Discount Codes Management
    @GetMapping("/discount-codes")
    public ResponseEntity<List<DiscountCode>> getAllDiscountCodes() {
        return ResponseEntity.ok(discountCodeService.getAllDiscountCodes());
    }
    
    @PostMapping("/discount-codes")
    public ResponseEntity<DiscountCode> createDiscountCode(@RequestBody DiscountCode discountCode) {
        return ResponseEntity.ok(discountCodeService.createDiscountCode(discountCode));
    }
    
    @PutMapping("/discount-codes/{id}")
    public ResponseEntity<DiscountCode> updateDiscountCode(@PathVariable Long id, @RequestBody DiscountCode discountCode) {
        return ResponseEntity.ok(discountCodeService.updateDiscountCode(id, discountCode));
    }
    
    @DeleteMapping("/discount-codes/{id}")
    public ResponseEntity<Void> deleteDiscountCode(@PathVariable Long id) {
        discountCodeService.deleteDiscountCode(id);
        return ResponseEntity.ok().build();
    }
    
    @PatchMapping("/discount-codes/{id}/toggle")
    public ResponseEntity<DiscountCode> toggleDiscountCode(@PathVariable Long id) {
        return ResponseEntity.ok(discountCodeService.toggleActive(id));
    }
    
    // Contact Messages Management
    @GetMapping("/contacts")
    public ResponseEntity<?> getAllContactMessages() {
        return ResponseEntity.ok(contactMessageService.getAllMessages());
    }
    
    @GetMapping("/contacts/unread-count")
    public ResponseEntity<Long> getUnreadCount() {
        return ResponseEntity.ok(contactMessageService.getUnreadCount());
    }
    
    @PatchMapping("/contacts/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(contactMessageService.markAsRead(id));
    }
    
    @DeleteMapping("/contacts/{id}")
    public ResponseEntity<Void> deleteContactMessage(@PathVariable Long id) {
        contactMessageService.deleteMessage(id);
        return ResponseEntity.ok().build();
    }
    
    @PostMapping("/contacts/{id}/reply")
    public ResponseEntity<ContactMessage> replyToContactMessage(@PathVariable Long id, @RequestBody ReplyRequest request) {
        System.out.println("=== REPLY TO MESSAGE ===");
        System.out.println("Message ID: " + id);
        System.out.println("Reply: " + request.getReply());
        System.out.println("Replied By: " + request.getRepliedBy());
        
        ContactMessage result = contactMessageService.replyToMessage(id, request.getReply(), request.getRepliedBy());
        
        System.out.println("Reply saved successfully!");
        return ResponseEntity.ok(result);
    }
    
    @Data
    public static class ReplyRequest {
        private String reply;
        private String repliedBy;
    }
    
    // Chat Management (New messaging system)
    @GetMapping("/conversations")
    public ResponseEntity<?> getAllConversations() {
        return ResponseEntity.ok(chatService.getAllConversations());
    }
    
    @GetMapping("/conversations/{id}/messages")
    public ResponseEntity<?> getConversationMessages(@PathVariable Long id) {
        return ResponseEntity.ok(chatService.getMessages(id));
    }
    
    @PostMapping("/conversations/{id}/mark-read")
    public ResponseEntity<?> markConversationAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(chatService.markAsRead(id));
    }
    
    @DeleteMapping("/conversations/{id}")
    public ResponseEntity<Void> deleteConversation(@PathVariable Long id) {
        chatService.deleteConversation(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/conversations/unread-count")
    public ResponseEntity<Long> getUnreadConversationsCount() {
        return ResponseEntity.ok(chatService.getUnreadCount());
    }
    
    // Reviews Management
    @GetMapping("/reviews")
    public ResponseEntity<List<Review>> getAllReviews() {
        return ResponseEntity.ok(reviewService.getAllReviews());
    }
    
    @DeleteMapping("/reviews/{id}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long id) {
        reviewService.deleteReview(id);
        return ResponseEntity.ok().build();
    }
}









