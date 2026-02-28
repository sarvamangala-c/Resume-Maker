package com.service.backend.service;

import com.service.backend.model.User;
import java.util.Map;

public interface UserService {
    Map<String, Object> login(User user) throws Exception;
    Map<String, Object> register(User user) throws Exception;
    User getUserFromToken(String token) throws Exception;
    void saveUser(User user);
}
