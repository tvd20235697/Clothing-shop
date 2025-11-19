package com.fashionstore.service;

import com.fashionstore.entity.CharityFund;
import com.fashionstore.repository.CharityFundRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CharityFundService {
    
    private final CharityFundRepository charityFundRepository;
    private static final BigDecimal CHARITY_PERCENTAGE = new BigDecimal("0.05"); // 5%
    
    @Transactional
    public CharityFund contributeFromOrder(Long orderId, BigDecimal orderTotal, LocalDateTime orderCreatedAt) {
        // Kiểm tra xem đã có contribution cho order này chưa
        List<CharityFund> existing = charityFundRepository.findByOrderId(orderId);
        if (!existing.isEmpty()) {
            System.out.println("⚠️ Order #" + orderId + " already has charity contribution. Skipping...");
            return existing.get(0);
        }
        
        // Calculate 5% of order total
        BigDecimal charityAmount = orderTotal.multiply(CHARITY_PERCENTAGE)
                .setScale(2, RoundingMode.HALF_UP);
        
        CharityFund charityFund = new CharityFund();
        charityFund.setOrderId(orderId);
        charityFund.setOrderTotal(orderTotal);
        charityFund.setCharityAmount(charityAmount);
        charityFund.setNote("Đóng góp 5% từ đơn hàng #" + orderId);
        charityFund.setContributedAt(orderCreatedAt); // Dùng thời gian đặt đơn
        
        CharityFund saved = charityFundRepository.save(charityFund);
        System.out.println("💰 Added charity: " + charityAmount + " for order #" + orderId);
        return saved;
    }
    
    @Transactional
    public void removeContributionByOrderId(Long orderId) {
        System.out.println("🔍 Searching for charity contributions for order #" + orderId);
        List<CharityFund> contributions = charityFundRepository.findByOrderId(orderId);
        System.out.println("📋 Found " + contributions.size() + " contribution(s)");
        
        if (!contributions.isEmpty()) {
            // Log amount trước khi xóa
            BigDecimal totalRemoved = contributions.stream()
                .map(CharityFund::getCharityAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
            
            System.out.println("💸 Removing " + totalRemoved + " VNĐ from charity fund");
            
            charityFundRepository.deleteAll(contributions);
            charityFundRepository.flush(); // Force delete ngay
            
            System.out.println("✅ Successfully removed " + contributions.size() + " charity contribution(s) for order #" + orderId);
        } else {
            System.out.println("⚠️ No charity contribution found for order #" + orderId + " - nothing to remove");
        }
    }
    
    public List<CharityFund> getAllContributions() {
        return charityFundRepository.findAllByOrderByContributedAtDesc();
    }
    
    public BigDecimal getTotalFund() {
        return charityFundRepository.getTotalCharityAmount();
    }
    
    public Long getTotalContributionsCount() {
        return charityFundRepository.getTotalContributions();
    }
    
    public Map<String, Object> getCharityStatistics() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalFund", getTotalFund());
        stats.put("totalContributions", getTotalContributionsCount());
        stats.put("contributions", getAllContributions());
        return stats;
    }
}



