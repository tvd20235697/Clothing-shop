package com.fashionstore.repository;

import com.fashionstore.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    
    List<Message> findByConversationIdOrderByCreatedAtAsc(Long conversationId);
    
    Long countByConversationIdAndIsReadFalseAndSenderType(Long conversationId, String senderType);
}




