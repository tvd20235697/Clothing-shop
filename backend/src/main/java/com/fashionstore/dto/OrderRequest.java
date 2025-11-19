package com.fashionstore.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderRequest {
    @NotBlank
    private String name;
    
    @NotBlank
    private String phone;
    
    private String email;
    
    @NotBlank
    private String address;
    
    private String note;
    
    @NotEmpty
    private List<OrderItemRequest> items;
    
    private String discountCode;
    
    @Data
    public static class OrderItemRequest {
        private Long productId;
        private String productName;
        private String productImage;
        private String selectedSize;
        private BigDecimal price;
        private Integer quantity;
    }
}




















