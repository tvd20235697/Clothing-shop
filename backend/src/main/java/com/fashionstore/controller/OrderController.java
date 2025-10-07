package com.fashionstore.controller;

import com.fashionstore.dto.OrderRequest;
import com.fashionstore.entity.Order;
import com.fashionstore.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    
    private final OrderService orderService;
    
    @GetMapping("/my-orders")
    public ResponseEntity<List<Order>> getMyOrders(Authentication authentication) {
        // In real app, get userId from JWT token
        // For now, assuming userId is passed or extracted from authentication
        Long userId = 1L; // TODO: Get from authentication
        return ResponseEntity.ok(orderService.getOrdersByUserId(userId));
    }
    
    @PostMapping
    public ResponseEntity<Order> createOrder(@Valid @RequestBody OrderRequest request,
                                            Authentication authentication) {
        Long userId = 1L; // TODO: Get from authentication
        Order order = orderService.createOrder(userId, request);
        return ResponseEntity.ok(order);
    }
}

