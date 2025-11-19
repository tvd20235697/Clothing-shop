package com.fashionstore.repository;

import com.fashionstore.entity.PasswordResetToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

@Repository
public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {
    
    Optional<PasswordResetToken> findByTokenAndIsUsedFalse(String token);
    
    Optional<PasswordResetToken> findByEmailAndIsUsedFalse(String email);
    
    void deleteByExpiryDateBefore(LocalDateTime date);
    
    void deleteByEmail(String email);
}





