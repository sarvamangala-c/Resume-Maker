package com.service.backend.controller;

import com.service.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public String rootEndpoint() {
        return "✅ Test API is working! Available endpoints: /public, /mongo, /auth, /admin";
    }

    @GetMapping("/public")
    public String publicEndpoint() {
        return "✅ This is a public endpoint. No authentication required.";
    }

    @GetMapping("/mongo")
    public String mongoTestEndpoint() {
        try {
            long userCount = userRepository.count();
            return "✅ MongoDB connection successful! Found " + userCount + " users in database.";
        } catch (Exception e) {
            return "❌ MongoDB connection failed: " + e.getMessage();
        }
    }

    @GetMapping("/auth")
    @PreAuthorize("hasRole('USER')")
    public String secureEndpoint() {
        return "🔒 This is a secure endpoint. You are authenticated!";
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public String adminEndpoint() {
        return "👑 This is an admin-only endpoint.";
    }
}
