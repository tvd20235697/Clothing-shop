package com.fashionstore.service;

import com.fashionstore.entity.Review;
import com.fashionstore.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {
    
    private final ReviewRepository reviewRepository;
    
    public List<Review> getReviewsByProductId(Long productId) {
        return reviewRepository.findByProductIdOrderByCreatedAtDesc(productId);
    }
    
    @Transactional
    public Review createReview(Long productId, String authorName, Integer rating, String text, Long userId) {
        Review review = new Review();
        review.setProductId(productId);
        review.setAuthorName(authorName);
        review.setRating(rating);
        review.setReviewText(text);
        review.setUserId(userId);
        return reviewRepository.save(review);
    }
    
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }
    
    @Transactional
    public void deleteReview(Long id) {
        reviewRepository.deleteById(id);
    }
}









