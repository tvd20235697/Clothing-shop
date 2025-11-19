package com.fashionstore.dto;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class ConversationDTO {
    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private String subject;
    private Boolean isRead;
    private LocalDateTime lastMessageAt;
    private String lastMessagePreview;
    private String lastSender;
    private Integer unreadCount;
    private List<MessageDTO> messages;
    private LocalDateTime createdAt;
}




