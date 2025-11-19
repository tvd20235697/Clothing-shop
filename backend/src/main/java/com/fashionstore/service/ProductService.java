package com.fashionstore.service;

import com.fashionstore.dto.ProductDTO;
import com.fashionstore.dto.ReviewDTO;
import com.fashionstore.entity.Product;
import com.fashionstore.entity.Review;
import com.fashionstore.repository.ProductRepository;
import com.fashionstore.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {
    
    private final ProductRepository productRepository;
    private final ReviewRepository reviewRepository;
    
    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public ProductDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        return convertToDTO(product);
    }
    
    public List<ProductDTO> getProductsByCategory(String category) {
        return productRepository.findByCategory(category).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<ProductDTO> getSaleProducts() {
        return productRepository.findBySalePriceIsNotNull().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public ProductDTO createProduct(ProductDTO productDTO) {
        Product product = convertToEntity(productDTO);
        Product saved = productRepository.save(product);
        return convertToDTO(saved);
    }
    
    @Transactional
    public ProductDTO updateProduct(Long id, ProductDTO productDTO) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        product.setName(productDTO.getName());
        product.setCategory(productDTO.getCategory());
        product.setPrice(productDTO.getPrice());
        product.setSalePrice(productDTO.getSalePrice());
        product.setImage(productDTO.getImage());
        product.setDescription(productDTO.getDescription());
        product.setStock(productDTO.getStock());
        if (productDTO.getSizes() != null) {
            product.setSizes(String.join(",", productDTO.getSizes()));
        }
        
        Product updated = productRepository.save(product);
        return convertToDTO(updated);
    }
    
    @Transactional
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
    
    @Transactional
    public ProductDTO setSalePrice(Long id, BigDecimal salePrice) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        product.setSalePrice(salePrice);
        return convertToDTO(productRepository.save(product));
    }
    
    private ProductDTO convertToDTO(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setCategory(product.getCategory());
        dto.setPrice(product.getPrice());
        dto.setSalePrice(product.getSalePrice());
        dto.setImage(product.getImage());
        dto.setDescription(product.getDescription());
        dto.setStock(product.getStock());
        
        if (product.getSizes() != null && !product.getSizes().isEmpty()) {
            dto.setSizes(Arrays.asList(product.getSizes().split(",")));
        }
        
        // Get reviews
        List<Review> reviews = reviewRepository.findByProductIdOrderByCreatedAtDesc(product.getId());
        dto.setReviews(reviews.stream()
                .map(this::convertReviewToDTO)
                .collect(Collectors.toList()));
        
        return dto;
    }
    
    private Product convertToEntity(ProductDTO dto) {
        Product product = new Product();
        product.setName(dto.getName());
        product.setCategory(dto.getCategory());
        product.setPrice(dto.getPrice());
        product.setSalePrice(dto.getSalePrice());
        product.setImage(dto.getImage());
        product.setDescription(dto.getDescription());
        product.setStock(dto.getStock());
        if (dto.getSizes() != null) {
            product.setSizes(String.join(",", dto.getSizes()));
        }
        return product;
    }
    
    private ReviewDTO convertReviewToDTO(Review review) {
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setRating(review.getRating());
        dto.setText(review.getReviewText());
        dto.setAuthor(review.getAuthorName());
        dto.setDate(review.getCreatedAt());
        return dto;
    }
}




















