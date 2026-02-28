package com.service.backend.service;

import com.service.backend.model.User;
import com.service.backend.security.jwt.JwtUtils;
import com.service.backend.security.services.UserDetailsImpl;
import io.jsonwebtoken.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import io.jsonwebtoken.security.Keys;

@Service
public class UserServiceImpl implements UserService {

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.expiration}")
    private long jwtExpirationMs;

    private final MongoTemplate mongoTemplate;
    private final BCryptPasswordEncoder passwordEncoder;
    private Key key;
    private final JwtUtils jwtUtils;

    @Autowired
    public UserServiceImpl(MongoTemplate mongoTemplate, JwtUtils jwtUtils) {
        this.mongoTemplate = mongoTemplate;
        this.passwordEncoder = new BCryptPasswordEncoder();
        this.jwtUtils = jwtUtils;
    }

    @PostConstruct
    public void init() {
        this.key = Keys.hmacShaKeyFor(jwtSecret.getBytes());
    }

    @Override
    public Map<String, Object> login(User user) throws Exception {
        // Find user by email
        Query query = new Query(Criteria.where("email").is(user.getEmail()));
        User existingUser = mongoTemplate.findOne(query, User.class);

        if (existingUser == null) {
            throw new Exception("User not found");
        }

        // Verify password
        if (!passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            throw new Exception("Invalid password");
        }

        // Generate JWT token
        String token = generateToken(existingUser);

        // Return user data and token
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "User logged in successfully");
        response.put("user", existingUser);
        response.put("token", token);
        return response;
    }

    @Override
    public Map<String, Object> register(User user) throws Exception {
        // Check if user already exists
        Query query = new Query(Criteria.where("email").is(user.getEmail()));
        if (mongoTemplate.exists(query, User.class)) {
            throw new Exception("Email already in use");
        }

        // Hash password
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        
        // Save user
        User savedUser = mongoTemplate.save(user);
        
        // Generate JWT token
        UserDetailsImpl userDetails = UserDetailsImpl.build(savedUser);
        Authentication authentication = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
        String token = jwtUtils.generateJwtToken(authentication);

        // Return user data and token
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "User registered successfully");
        response.put("user", savedUser);
        response.put("token", token);
        return response;
    }

    @Override
    public User getUserFromToken(String token) throws Exception {
        try {
        // Get username from token
        String subject = jwtUtils.getUserNameFromJwtToken(token);
            
            // Try to find user by username first
            Query query = new Query(Criteria.where("username").is(subject));
            User user = mongoTemplate.findOne(query, User.class);
            
            // If not found by username, try by email
            if (user == null) {
                query = new Query(Criteria.where("email").is(subject));
                user = mongoTemplate.findOne(query, User.class);
            }
            
            if (user == null) {
                throw new Exception("User not found");
            }
            
            return user;
        } catch (Exception e) {
            throw new Exception("Invalid token");
        }
    }

    private String generateToken(User user) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpirationMs);

        return Jwts.builder()
                .setSubject(user.getUsername())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(key)
                .compact();
    }

    @Override
    public void saveUser(User user) {
        mongoTemplate.save(user);
    }
}
