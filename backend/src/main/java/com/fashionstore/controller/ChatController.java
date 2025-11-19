package com.fashionstore.controller;

import com.fashionstore.entity.Conversation;
import com.fashionstore.entity.Message;
import com.fashionstore.service.ChatService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {
    
    private final ChatService chatService;
    
    // User: Get or create conversation
    @PostMapping("/conversation")
    public ResponseEntity<Conversation> getOrCreateConversation(@RequestBody ConversationRequest request) {
        return ResponseEntity.ok(chatService.getOrCreateConversation(
            request.getUserId(),
            request.getUserName(),
            request.getUserEmail(),
            request.getSubject()
        ));
    }
    
    // User: Get my conversation
    @GetMapping("/conversation/user/{userId}")
    public ResponseEntity<Conversation> getMyConversation(@PathVariable Long userId) {
        Conversation conversation = chatService.getConversationByUserId(userId);
        if (conversation == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(conversation);
    }
    
    // Send message
    @PostMapping("/message")
    public ResponseEntity<Message> sendMessage(@RequestBody MessageRequest request) {
        return ResponseEntity.ok(chatService.sendMessage(
            request.getConversationId(),
            request.getSenderType(),
            request.getSenderName(),
            request.getContent()
        ));
    }
    
    // Get messages in conversation
    @GetMapping("/conversation/{conversationId}/messages")
    public ResponseEntity<List<Message>> getMessages(@PathVariable Long conversationId) {
        return ResponseEntity.ok(chatService.getMessages(conversationId));
    }
    
    // Mark messages as read
    @PostMapping("/conversation/{conversationId}/read")
    public ResponseEntity<Void> markMessagesAsRead(
            @PathVariable Long conversationId,
            @RequestBody Map<String, String> request) {
        String readerType = request.get("readerType");
        chatService.markMessagesAsRead(conversationId, readerType);
        return ResponseEntity.ok().build();
    }
    
    @Data
    static class ConversationRequest {
        private Long userId;
        private String userName;
        private String userEmail;
        private String subject;
    }
    
    @Data
    static class MessageRequest {
        private Long conversationId;
        private String senderType;
        private String senderName;
        private String content;
    }
}




