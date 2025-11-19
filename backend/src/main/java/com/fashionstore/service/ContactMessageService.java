package com.fashionstore.service;

import com.fashionstore.entity.ContactMessage;
import com.fashionstore.repository.ContactMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactMessageService {
    
    private final ContactMessageRepository contactMessageRepository;
    
    public List<ContactMessage> getAllMessages() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }
    
    public List<ContactMessage> getUnreadMessages() {
        return contactMessageRepository.findByIsReadFalseOrderByCreatedAtDesc();
    }
    
    public Long getUnreadCount() {
        return contactMessageRepository.countByIsReadFalse();
    }
    
    @Transactional
    public ContactMessage createMessage(ContactMessage message) {
        return contactMessageRepository.save(message);
    }
    
    @Transactional
    public ContactMessage markAsRead(Long id) {
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found"));
        message.setIsRead(true);
        return contactMessageRepository.save(message);
    }
    
    @Transactional
    public void deleteMessage(Long id) {
        contactMessageRepository.deleteById(id);
    }
    
    @Transactional
    public ContactMessage replyToMessage(Long id, String replyText, String repliedBy) {
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found"));
        message.setReply(replyText);
        message.setRepliedAt(java.time.LocalDateTime.now());
        message.setRepliedBy(repliedBy);
        message.setIsRead(true);
        return contactMessageRepository.save(message);
    }
}
















