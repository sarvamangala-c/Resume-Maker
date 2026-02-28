package com.service.backend.service;

import com.service.backend.model.User;
import com.service.backend.repository.UserRepository;
import com.service.backend.security.services.UserDetailsImpl;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;

    public UserDetailsServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        System.out.println("Looking for user with username: " + username);
        
        User user;
        if (username.contains("@")) {
            user = userRepository.findByEmail(username)
                    .orElseThrow(() -> {
                        System.out.println("User not found in database by email: " + username);
                        return new UsernameNotFoundException("User Not Found with email: " + username);
                    });
        } else {
            user = userRepository.findByUsername(username)
                    .orElseThrow(() -> {
                        System.out.println("User not found in database by username: " + username);
                        return new UsernameNotFoundException("User Not Found with username: " + username);
                    });
        }

        System.out.println("User found in database: " + user.getUsername());
        System.out.println("User ID: " + user.getId());
        
        return UserDetailsImpl.build(user);
    }
}
