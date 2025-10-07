package com.fashionstore.controller;

import com.fashionstore.entity.Review;
import com.fashionstore.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {
    
    private final ReviewService reviewService;
    
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Review>> getProductReviews(@PathVariable Long productId) {
        return ResponseEntity.ok(reviewService.getReviewsByProductId(productId));
    }
    
    @PostMapping
    public ResponseEntity<Review> createReview(@RequestBody Map<String, Object> request) {
        Long productId = Long.valueOf(request.get("productId").toString());
        String authorName = request.get("authorName").toString();
        Integer rating = Integer.valueOf(request.get("rating").toString());
        String text = request.get("text").toString();
        Long userId = request.get("userId") != null ? Long.valueOf(request.get("userId").toString()) : null;
        
        Review review = reviewService.createReview(productId, authorName, rating, text, userId);
        return ResponseEntity.ok(review);
    }
}

