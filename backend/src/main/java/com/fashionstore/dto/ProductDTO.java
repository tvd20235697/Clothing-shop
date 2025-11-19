package com.fashionstore.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class ProductDTO {
    private Long id;
    private String name;
    private String category;
    private BigDecimal price;
    private BigDecimal salePrice;
    private String image;
    private String description;
    private Integer stock;
    private List<String> sizes;
    private List<ReviewDTO> reviews;
}




















