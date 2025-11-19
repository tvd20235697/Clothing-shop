package com.fashionstore.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "contact_messages")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ContactMessage {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String email;
    
    private String phone;
    
    @Column(nullable = false)
    private String subject;
    
    @Column(nullable = false, columnDefinition = "NVARCHAR(MAX)")
    private String message;
    
    @Column(name = "is_read")
    private Boolean isRead = false;
    
    @Column(columnDefinition = "NVARCHAR(MAX)")
    private String reply;
    
    @Column(name = "replied_at")
    private LocalDateTime repliedAt;
    
    @Column(name = "replied_by")
    private String repliedBy;
    
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
















