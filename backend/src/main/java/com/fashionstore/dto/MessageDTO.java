package com.fashionstore.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class MessageDTO {
    private Long id;
    private Long conversationId;
    private String senderType;
    private String senderName;
    private String content;
    private Boolean isRead;
    private LocalDateTime createdAt;
}




