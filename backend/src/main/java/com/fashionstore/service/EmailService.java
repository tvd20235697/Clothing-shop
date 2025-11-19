package com.fashionstore.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {
    
    private final JavaMailSender mailSender;
    
    @Value("${spring.mail.username}")
    private String fromEmail;
    
    public void sendPasswordResetEmail(String toEmail, String resetToken, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Mã Khôi Phục Mật Khẩu - Fashion Store");
            
            String emailBody = String.format("""
                Xin chào %s,
                
                Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản của bạn.
                
                Mã xác nhận của bạn là: %s
                
                Mã này sẽ hết hạn sau 15 phút.
                
                Nếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.
                
                Trân trọng,
                Fashion Store Team
                
                ---
                Hotline: 0969272243
                Email: tranvanduy2k5gtc@gmail.com
                """, userName, resetToken);
            
            message.setText(emailBody);
            
            mailSender.send(message);
            System.out.println("✅ Password reset email sent to: " + toEmail);
            
        } catch (Exception e) {
            System.err.println("❌ Failed to send email to: " + toEmail);
            System.err.println("Error: " + e.getMessage());
            throw new RuntimeException("Failed to send email: " + e.getMessage());
        }
    }
    
    public void sendPasswordChangedEmail(String toEmail, String userName) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("Mật Khẩu Đã Được Thay Đổi - Fashion Store");
            
            String emailBody = String.format("""
                Xin chào %s,
                
                Mật khẩu tài khoản của bạn đã được thay đổi thành công.
                
                Nếu bạn không thực hiện thao tác này, vui lòng liên hệ ngay:
                - Hotline: 0969272243
                - Email: tranvanduy2k5gtc@gmail.com
                
                Trân trọng,
                Fashion Store Team
                """, userName);
            
            message.setText(emailBody);
            mailSender.send(message);
            
            System.out.println("✅ Password changed notification sent to: " + toEmail);
            
        } catch (Exception e) {
            System.err.println("❌ Failed to send notification to: " + toEmail);
            e.printStackTrace();
            // Không throw exception vì đây chỉ là notification
        }
    }
}





