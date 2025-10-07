package com.fashionstore.controller;

import com.fashionstore.entity.ContactMessage;
import com.fashionstore.service.ContactMessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {
    
    private final ContactMessageService contactMessageService;
    
    @PostMapping
    public ResponseEntity<ContactMessage> submitContactForm(@RequestBody ContactMessage message) {
        return ResponseEntity.ok(contactMessageService.createMessage(message));
    }
}

