package com.service.backend;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;
import com.service.backend.model.Resume;

public interface ResumeService {

    Map<String, Object> generateResumeResponse(String userResumeDescription) throws IOException;

    Map<String, Object> generateResumeResponse(MultipartFile file) throws IOException;
    
    // MongoDB operations
    Resume saveResume(Resume resume);
    
    List<Resume> getAllResumes();
    
    Resume getResumeById(String id);
    
    Resume updateResume(String id, Resume resume);
    
    void deleteResume(String id);
    
    // User-specific operations
    String getUserIdFromToken(String token);
    
    Resume getResumeByUserId(String userId);
    
    Resume saveResumeForUser(String userId, Resume resume);
}
