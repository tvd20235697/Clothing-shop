package com.fashionstore.repository;

import com.fashionstore.entity.DiscountCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DiscountCodeRepository extends JpaRepository<DiscountCode, Long> {
    Optional<DiscountCode> findByCodeAndIsActiveTrue(String code);
    List<DiscountCode> findByIsActiveTrue();
    List<DiscountCode> findByForUserIdIsNullAndIsActiveTrue();
    List<DiscountCode> findByForUserIdAndIsActiveTrue(Long userId);
}




















