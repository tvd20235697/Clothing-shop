package com.fashionstore.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "charity_funds")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CharityFund {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long orderId;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal orderTotal;
    
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal charityAmount;
    
    @Column(nullable = false)
    private LocalDateTime contributedAt;
    
    @Column(length = 500)
    private String note;
}



