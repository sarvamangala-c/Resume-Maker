package com.service.backend.controller;

import com.service.backend.model.Resume;
import com.service.backend.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mongo/resumes")
@CrossOrigin(origins = "*")
public class MongoResumeController {

    private final ResumeService resumeService;

    @Autowired
    public MongoResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping
    public ResponseEntity<Resume> createResume(@RequestBody Resume resume) {
        try {
            Resume savedResume = resumeService.saveResume(resume);
            return new ResponseEntity<>(savedResume, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping
    public ResponseEntity<List<Resume>> getAllResumes() {
        try {
            List<Resume> resumes = resumeService.getAllResumes();
            return new ResponseEntity<>(resumes, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resume> getResumeById(@PathVariable String id) {
        try {
            Resume resume = resumeService.getResumeById(id);
            if (resume != null) {
                return new ResponseEntity<>(resume, HttpStatus.OK);
            } else {
                return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Resume> updateResume(@PathVariable String id, @RequestBody Resume resume) {
        try {
            Resume updatedResume = resumeService.updateResume(id, resume);
            if (updatedResume != null) {
                return new ResponseEntity<>(updatedResume, HttpStatus.OK);
            } else {
                return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(null, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteResume(@PathVariable String id) {
        try {
            resumeService.deleteResume(id);
            return new ResponseEntity<>("Resume deleted successfully", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error deleting resume", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/user")
    public ResponseEntity<?> getUserResume(@RequestHeader(value = "Authorization", required = false) String token) {
        try {
            // Check if token is provided
            if (token == null || token.trim().isEmpty()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Authorization token is required");
            }
            
            // Remove "Bearer " from the token
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }
            
            // Get user ID from token (you'll need to implement this in your service)
            String userId = resumeService.getUserIdFromToken(token);
            
            // Fetch user's resume data
            Resume userResume = resumeService.getResumeByUserId(userId);
            
            if (userResume != null) {
                return ResponseEntity.ok(userResume);
            } else {
                return ResponseEntity.ok(null); // Return null if no resume found
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error fetching user resume: " + e.getMessage());
        }
    }

    @PostMapping("/user")
    public ResponseEntity<?> saveUserResume(@RequestHeader(value = "Authorization", required = false) String token, @RequestBody Resume resume) {
        try {
            // Check if token is provided
            if (token == null || token.trim().isEmpty()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Authorization token is required");
            }
            
            // Remove "Bearer " from the token
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }
            
            // Get user ID from token
            String userId = resumeService.getUserIdFromToken(token);
            
            // Save resume for the user
            Resume savedResume = resumeService.saveResumeForUser(userId, resume);
            
            return ResponseEntity.ok(savedResume);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error saving user resume: " + e.getMessage());
        }
    }
}
