package com.fashionstore.controller;

import com.fashionstore.service.CharityFundService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/charity")
@RequiredArgsConstructor
public class CharityFundController {
    
    private final CharityFundService charityFundService;
    
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getStatistics() {
        return ResponseEntity.ok(charityFundService.getCharityStatistics());
    }
}



