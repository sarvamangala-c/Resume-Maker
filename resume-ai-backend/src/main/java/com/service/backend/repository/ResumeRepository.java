package com.service.backend.repository;

import com.service.backend.model.Resume;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResumeRepository extends MongoRepository<Resume, String> {
    
    // Find resumes by full name
    List<Resume> findByPersonalInformationFullNameContainingIgnoreCase(String fullName);
    
    // Find resumes by email
    Optional<Resume> findByPersonalInformationEmail(String email);
    
    // Find resumes by skills
    @Query("{'skills.title': {$regex: ?0, $options: 'i'}}")
    List<Resume> findBySkillsTitle(String skillTitle);
    
    // Find resumes by company
    @Query("{'experience.company': {$regex: ?0, $options: 'i'}}")
    List<Resume> findByExperienceCompany(String company);
    
    // Find resumes by user ID
    List<Resume> findByUserId(String userId);
    
    // Find all resumes ordered by creation date (newest first)
    List<Resume> findAllByOrderByCreatedAtDesc();
}
