package com.fashionstore.repository;

import com.fashionstore.entity.CharityFund;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface CharityFundRepository extends JpaRepository<CharityFund, Long> {
    
    List<CharityFund> findAllByOrderByContributedAtDesc();
    
    List<CharityFund> findByOrderId(Long orderId);
    
    @Query("SELECT COALESCE(SUM(c.charityAmount), 0) FROM CharityFund c")
    BigDecimal getTotalCharityAmount();
    
    @Query("SELECT COUNT(c) FROM CharityFund c")
    Long getTotalContributions();
}



