package com.fashionstore.service;

import com.fashionstore.dto.AuthResponse;
import com.fashionstore.dto.LoginRequest;
import com.fashionstore.dto.RegisterRequest;
import com.fashionstore.entity.PasswordResetToken;
import com.fashionstore.entity.User;
import com.fashionstore.repository.PasswordResetTokenRepository;
import com.fashionstore.repository.UserRepository;
import com.fashionstore.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordResetTokenRepository resetTokenRepository;
    private final EmailService emailService;
    
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");
        
        User savedUser = userRepository.save(user);
        
        String token = jwtTokenProvider.generateToken(savedUser.getEmail());
        
        return new AuthResponse(
                token,
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole()
        );
    }
    
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String token = jwtTokenProvider.generateToken(user.getEmail());
        
        return new AuthResponse(
                token,
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole()
        );
    }
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    @Transactional
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    
    @Transactional
    public User updateUserRole(Long id, String role) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setRole(role);
        return userRepository.save(user);
    }
    
    @Transactional
    public User toggleUserActive(Long id, Boolean isActive) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setIsActive(isActive);
        return userRepository.save(user);
    }
    
    public Long getTotalUsersCount() {
        return userRepository.count();
    }
    
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
    // Password Reset Functions
    @Transactional
    public void sendPasswordResetToken(String email) {
        // Kiểm tra user tồn tại
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy tài khoản với email này"));
        
        // Xóa các token cũ của user này
        resetTokenRepository.deleteByEmail(email);
        
        // Tạo mã 6 số ngẫu nhiên
        String token = generateRandomToken();
        
        // Tạo reset token entity
        PasswordResetToken resetToken = new PasswordResetToken();
        resetToken.setToken(token);
        resetToken.setEmail(email);
        resetToken.setUserId(user.getId());
        resetToken.setExpiryDate(LocalDateTime.now().plusMinutes(15)); // Hết hạn sau 15 phút
        resetToken.setIsUsed(false);
        
        resetTokenRepository.save(resetToken);
        
        // Gửi email
        emailService.sendPasswordResetEmail(email, token, user.getName());
        
        System.out.println("✅ Password reset token sent to: " + email);
    }
    
    public boolean verifyResetToken(String token) {
        return resetTokenRepository.findByTokenAndIsUsedFalse(token)
                .filter(t -> t.getExpiryDate().isAfter(LocalDateTime.now()))
                .isPresent();
    }
    
    @Transactional
    public void resetPassword(String token, String newPassword) {
        // Tìm token
        PasswordResetToken resetToken = resetTokenRepository.findByTokenAndIsUsedFalse(token)
                .orElseThrow(() -> new RuntimeException("Mã xác nhận không hợp lệ"));
        
        // Kiểm tra hết hạn
        if (resetToken.getExpiryDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Mã xác nhận đã hết hạn. Vui lòng yêu cầu mã mới.");
        }
        
        // Tìm user và update password
        User user = userRepository.findById(resetToken.getUserId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
        
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        
        // Đánh dấu token đã sử dụng
        resetToken.setIsUsed(true);
        resetTokenRepository.save(resetToken);
        
        // Gửi email thông báo
        emailService.sendPasswordChangedEmail(user.getEmail(), user.getName());
        
        System.out.println("✅ Password reset successfully for: " + user.getEmail());
    }
    
    private String generateRandomToken() {
        Random random = new Random();
        int token = 100000 + random.nextInt(900000); // Số 6 chữ số
        return String.valueOf(token);
    }
}









