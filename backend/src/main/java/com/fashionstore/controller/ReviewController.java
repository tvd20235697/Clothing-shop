package com.fashionstore.controller;

import com.fashionstore.dto.ReviewRequest;
import com.fashionstore.entity.Review;
import com.fashionstore.entity.User;
import com.fashionstore.repository.UserRepository;
import com.fashionstore.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {
    
    private final ReviewService reviewService;
    private final UserRepository userRepository;
    
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Review>> getProductReviews(@PathVariable Long productId) {
        return ResponseEntity.ok(reviewService.getReviewsByProductId(productId));
    }
    
    @PostMapping
    public ResponseEntity<Review> createReview(@Valid @RequestBody ReviewRequest request,
                                              Authentication authentication) {
        String authorName = request.getAuthorName();
        Long userId = null;
        
        if (authentication != null && authentication.getName() != null) {
            User user = userRepository.findByEmail(authentication.getName()).orElse(null);
            if (user != null) {
                userId = user.getId();
                authorName = user.getName(); // Use authenticated user's name
            }
        }
        
        Review review = reviewService.createReview(
                request.getProductId(), 
                authorName, 
                request.getRating(), 
                request.getText(), 
                userId
        );
        return ResponseEntity.ok(review);
    }
}









