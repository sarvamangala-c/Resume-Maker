package com.service.backend.controller;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectWriter;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "*")
public class ResumeController {

    private final ObjectWriter prettyWriter;

    public ResumeController(ObjectMapper mapper) {
        this.prettyWriter = mapper.writerWithDefaultPrettyPrinter();
    }

    @GetMapping("/health")
    public String healthCheck() {
        return "Backend is working!";
    }

    @PostMapping("/generate")
    public String generateResume(@RequestBody Map<String, Object> input) throws Exception {
        // Get user description
        String userDescription = (String) input.getOrDefault("userDescription", "No description provided.");

        // Build dummy resume
        Map<String, Object> resume = new HashMap<>();
        resume.put("summary", userDescription);

        // Skills
        List<Map<String, String>> skills = Arrays.asList(
            Map.of("level", "Expert", "title", "Java"),
            Map.of("level", "Advanced", "title", "Spring Boot"),
            Map.of("level", "Advanced", "title", "Microservices"),
            Map.of("level", "Intermediate", "title", "MySQL"),
            Map.of("level", "Intermediate", "title", "PostgreSQL"),
            Map.of("level", "Intermediate", "title", "MongoDB"),
            Map.of("level", "Intermediate", "title", "AWS"),
            Map.of("level", "Intermediate", "title", "Docker")
        );
        resume.put("skills", skills);

        // Education
        List<Map<String, String>> education = Arrays.asList(
            Map.of(
                "graduationYear", "2020",
                "degree", "Bachelor of Computer Science",
                "location", "New York, NY",
                "university", "University of Technology"
            )
        );
        resume.put("education", education);

        // Projects
        List<Map<String, Object>> projects = Arrays.asList(
            Map.of(
                "title", "Expense Management System",
                "description", "Full-stack web application for tracking personal and business expenses",
                "githubLink", "github.com/dummygithub/expense-manager",
                "technologiesUsed", Arrays.asList("Spring Boot","React.js","MySQL","Docker")
            )
        );
        resume.put("projects", projects);

        // Experience
        List<Map<String, String>> experience = Arrays.asList(
            Map.of(
                "jobTitle", "Senior Software Developer",
                "company", "XYZ Solutions",
                "duration", "Jan 2022 - Present",
                "responsibility", "Led development of microservices using Spring Boot and Docker. Mentored junior developers.",
                "location", "New York, NY"
            ),
            Map.of(
                "jobTitle", "Software Engineer",
                "company", "ABC Tech",
                "duration", "Jun 2020 - Dec 2021",
                "responsibility", "Developed RESTful APIs using Spring Boot and MySQL. Collaborated on full-stack features.",
                "location", "San Francisco, CA"
            )
        );
        resume.put("experience", experience);

        // Certifications
        List<Map<String, String>> certifications = Arrays.asList(
            Map.of(
                "year", "2023",
                "issuingOrganization", "Amazon Web Services",
                "title", "AWS Certified Solutions Architect"
            )
        );
        resume.put("certifications", certifications);

        // Achievements
        List<Map<String, String>> achievements = Arrays.asList(
            Map.of(
                "year", "2023",
                "title", "Employee of the Year",
                "extraInformation", "Recognized for outstanding contributions to microservices architecture."
            )
        );
        resume.put("achievements", achievements);

        // Languages
        List<Map<String, Object>> languages = Arrays.asList(
            Map.of("id", 1, "name", "English"),
            Map.of("id", 2, "name", "Spanish")
        );
        resume.put("languages", languages);

        // Personal Information
        Map<String, String> personalInformation = Map.of(
            "fullName", "John Doe",
            "email", "john.doe@example.com",
            "phoneNumber", "+1-555-0123",
            "location", "New York, NY",
            "linkedIn", "linkedin.com/in/johndoe",
            "gitHub", "github.com/johndoe",
            "portfolio", "johndoe.dev"
        );
        resume.put("personalInformation", personalInformation);

        // Interests
        List<Map<String, Object>> interests = Arrays.asList(
            Map.of("id", 1, "name", "Open Source Contributions"),
            Map.of("id", 2, "name", "Cloud Architecture"),
            Map.of("id", 3, "name", "System Design")
        );
        resume.put("interests", interests);

        // Return pretty JSON string
        return prettyWriter.writeValueAsString(resume);
    }
}
