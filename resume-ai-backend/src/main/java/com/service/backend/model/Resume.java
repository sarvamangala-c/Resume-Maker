package com.service.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "resumes")
public class Resume {
    
    @Id
    private String id;
    
    private String userId;
    
    private PersonalInformation personalInformation;
    private String summary;
    private List<Skill> skills;
    private List<Experience> experience;
    private List<Education> education;
    private List<Certification> certifications;
    private List<Project> projects;
    private List<Achievement> achievements;
    private List<Language> languages;
    private List<Interest> interests;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PersonalInformation {
        private String fullName;
        private String email;
        private String phoneNumber;
        private String location;
        private String linkedIn;
        private String gitHub;
        private String portfolio;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Skill {
        private String title;
        private String level;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Experience {
        private String jobTitle;
        private String company;
        private String location;
        private String duration;
        private String responsibility;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Education {
        private String degree;
        private String university;
        private String location;
        private String graduationYear;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Certification {
        private String title;
        private String issuingOrganization;
        private String year;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Project {
        private String title;
        private String description;
        private List<String> technologiesUsed;
        private String githubLink;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Achievement {
        private String year;
        private String title;
        private String extraInformation;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Language {
        private String name;
        private Integer id;
    }
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Interest {
        private String name;
        private Integer id;
    }
}
