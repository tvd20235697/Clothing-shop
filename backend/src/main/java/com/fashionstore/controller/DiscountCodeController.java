package com.fashionstore.controller;

import com.fashionstore.entity.DiscountCode;
import com.fashionstore.service.DiscountCodeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/discount-codes")
@RequiredArgsConstructor
public class DiscountCodeController {
    
    private final DiscountCodeService discountCodeService;
    
    @GetMapping("/public/available")
    public ResponseEntity<List<DiscountCode>> getAvailableCodes(@RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(discountCodeService.getAvailableCodesForUser(userId));
    }
    
    @PostMapping("/public/validate")
    public ResponseEntity<Map<String, Object>> validateCode(@RequestBody Map<String, Object> request) {
        String code = request.get("code").toString();
        BigDecimal orderTotal = new BigDecimal(request.get("orderTotal").toString());
        Long userId = request.get("userId") != null ? Long.valueOf(request.get("userId").toString()) : null;
        
        BigDecimal discount = discountCodeService.calculateDiscount(code, orderTotal, userId);
        
        return ResponseEntity.ok(Map.of(
                "valid", discount.compareTo(BigDecimal.ZERO) > 0,
                "discountAmount", discount
        ));
    }
}




















