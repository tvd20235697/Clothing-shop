package com.fashionstore.service;

import com.fashionstore.entity.Conversation;
import com.fashionstore.entity.Message;
import com.fashionstore.repository.ConversationRepository;
import com.fashionstore.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatService {
    
    private final ConversationRepository conversationRepository;
    private final MessageRepository messageRepository;
    
    // Get or create conversation for user
    @Transactional
    public Conversation getOrCreateConversation(Long userId, String userName, String userEmail, String subject) {
        return conversationRepository.findByUserId(userId)
                .orElseGet(() -> {
                    Conversation conversation = new Conversation();
                    conversation.setUserId(userId);
                    conversation.setUserName(userName);
                    conversation.setUserEmail(userEmail);
                    conversation.setSubject(subject);
                    conversation.setIsRead(false);
                    conversation.setLastMessageAt(LocalDateTime.now());
                    return conversationRepository.save(conversation);
                });
    }
    
    // Send message
    @Transactional
    public Message sendMessage(Long conversationId, String senderType, String senderName, String content) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));
        
        Message message = new Message();
        message.setConversation(conversation);
        message.setConversationId(conversationId);
        message.setSenderType(senderType);
        message.setSenderName(senderName);
        message.setContent(content);
        message.setIsRead(false);
        
        Message savedMessage = messageRepository.save(message);
        
        // Update conversation
        conversation.setLastMessageAt(LocalDateTime.now());
        conversation.setLastMessagePreview(content.length() > 100 ? content.substring(0, 100) + "..." : content);
        conversation.setLastSender(senderType);
        
        // If admin sends message, mark as read from admin side
        if ("admin".equals(senderType)) {
            conversation.setIsRead(true);
        } else {
            conversation.setIsRead(false);
        }
        
        conversationRepository.save(conversation);
        
        return savedMessage;
    }
    
    // Get all conversations (for admin)
    public List<Conversation> getAllConversations() {
        return conversationRepository.findAllByOrderByLastMessageAtDesc();
    }
    
    // Get conversation by user ID (for user)
    public Conversation getConversationByUserId(Long userId) {
        return conversationRepository.findByUserId(userId).orElse(null);
    }
    
    // Get messages in conversation
    public List<Message> getMessages(Long conversationId) {
        return messageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId);
    }
    
    // Mark conversation as read
    @Transactional
    public Conversation markAsRead(Long conversationId) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));
        conversation.setIsRead(true);
        return conversationRepository.save(conversation);
    }
    
    // Mark messages as read
    @Transactional
    public void markMessagesAsRead(Long conversationId, String readerType) {
        List<Message> messages = messageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId);
        for (Message message : messages) {
            // Mark messages sent by the other party as read
            if (!message.getSenderType().equals(readerType)) {
                message.setIsRead(true);
            }
        }
        messageRepository.saveAll(messages);
    }
    
    // Get unread count
    public Long getUnreadCount() {
        return conversationRepository.countByIsReadFalse();
    }
    
    // Delete conversation
    @Transactional
    public void deleteConversation(Long conversationId) {
        conversationRepository.deleteById(conversationId);
    }
}




