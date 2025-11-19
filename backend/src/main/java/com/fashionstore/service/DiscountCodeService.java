package com.fashionstore.service;

import com.fashionstore.entity.DiscountCode;
import com.fashionstore.repository.DiscountCodeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DiscountCodeService {
    
    private final DiscountCodeRepository discountCodeRepository;
    
    public List<DiscountCode> getAllActiveCodes() {
        return discountCodeRepository.findByIsActiveTrue();
    }
    
    public List<DiscountCode> getAvailableCodesForUser(Long userId) {
        List<DiscountCode> allUserCodes = new ArrayList<>();
        allUserCodes.addAll(discountCodeRepository.findByForUserIdIsNullAndIsActiveTrue());
        if (userId != null) {
            allUserCodes.addAll(discountCodeRepository.findByForUserIdAndIsActiveTrue(userId));
        }
        return allUserCodes;
    }
    
    public BigDecimal calculateDiscount(String code, BigDecimal orderTotal, Long userId) {
        DiscountCode discount = discountCodeRepository.findByCodeAndIsActiveTrue(code)
                .orElse(null);
        
        if (discount == null) {
            return BigDecimal.ZERO;
        }
        
        // Check if user is eligible
        if (discount.getForUserId() != null && !discount.getForUserId().equals(userId)) {
            return BigDecimal.ZERO;
        }
        
        // Check expiry date
        if (discount.getExpiryDate() != null && discount.getExpiryDate().isBefore(LocalDate.now())) {
            return BigDecimal.ZERO;
        }
        
        // Check minimum order amount
        if (orderTotal.compareTo(discount.getMinOrderAmount()) < 0) {
            return BigDecimal.ZERO;
        }
        
        // Calculate discount
        if ("percentage".equals(discount.getDiscountType())) {
            return orderTotal.multiply(discount.getDiscountValue()).divide(new BigDecimal("100"));
        } else {
            return discount.getDiscountValue();
        }
    }
    
    @Transactional
    public DiscountCode createDiscountCode(DiscountCode discountCode) {
        return discountCodeRepository.save(discountCode);
    }
    
    @Transactional
    public DiscountCode updateDiscountCode(Long id, DiscountCode discountCode) {
        DiscountCode existing = discountCodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Discount code not found"));
        
        existing.setCode(discountCode.getCode());
        existing.setDiscountType(discountCode.getDiscountType());
        existing.setDiscountValue(discountCode.getDiscountValue());
        existing.setDescription(discountCode.getDescription());
        existing.setMinOrderAmount(discountCode.getMinOrderAmount());
        existing.setExpiryDate(discountCode.getExpiryDate());
        existing.setForUserId(discountCode.getForUserId());
        existing.setIsActive(discountCode.getIsActive());
        
        return discountCodeRepository.save(existing);
    }
    
    @Transactional
    public void deleteDiscountCode(Long id) {
        discountCodeRepository.deleteById(id);
    }
    
    public List<DiscountCode> getAllDiscountCodes() {
        return discountCodeRepository.findAll();
    }
    
    @Transactional
    public DiscountCode toggleActive(Long id) {
        DiscountCode discountCode = discountCodeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Discount code not found"));
        discountCode.setIsActive(!discountCode.getIsActive());
        return discountCodeRepository.save(discountCode);
    }
}









