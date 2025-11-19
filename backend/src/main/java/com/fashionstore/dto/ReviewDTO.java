package com.fashionstore.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ReviewDTO {
    private Long id;
    private Integer rating;
    private String text;
    private String author;
    private LocalDateTime date;
}




















