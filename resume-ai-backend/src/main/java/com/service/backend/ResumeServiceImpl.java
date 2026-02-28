package com.service.backend;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.service.backend.model.Resume;
import com.service.backend.repository.ResumeRepository;

import org.json.JSONObject;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.io.FileNotFoundException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ResumeServiceImpl implements ResumeService {

    private final ChatClient chatClient;
    private final ResumeRepository resumeRepository;

    @Autowired
    public ResumeServiceImpl(ChatClient.Builder builder, ResumeRepository resumeRepository) {
        this.chatClient = builder.build();
        this.resumeRepository = resumeRepository;
    }

    @Override
    public   Map<String, Object> generateResumeResponse(String userResumeDescription) throws IOException {

        String promptString = this.loadPromptFromFile("resume_prompt.txt");
        String promptContent = this.putValuesToTemplate(promptString, Map.of(
                "userDescription", userResumeDescription
        ));
        Prompt prompt = new Prompt(promptContent);
        String response = chatClient.prompt(prompt).call().content();
        Map<String, Object> stringObjectMap = parseMultipleResponses(response);
        //modify :
        return stringObjectMap;
    }


    String loadPromptFromFile(String filename) throws IOException {
        try (InputStream inputStream = getClass().getClassLoader().getResourceAsStream(filename)) {
            if (inputStream == null) {
                throw new FileNotFoundException("Resource not found: " + filename);
            }
            return new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    String putValuesToTemplate(String template, Map<String, String> values) {
        for (Map.Entry<String, String> entry : values.entrySet()) {

            template = template.replace("{{" + entry.getKey() + "}}", entry.getValue());

        }
        return template;
    }


    public static Map<String, Object> parseMultipleResponses(String response) {
        Map<String, Object> jsonResponse = new HashMap<>();

        // Extract content inside <think> tags
        int thinkStart = response.indexOf("<think>") + 7;
        int thinkEnd = response.indexOf("</think>");
        if (thinkStart != -1 && thinkEnd != -1) {
            String thinkContent = response.substring(thinkStart, thinkEnd).trim();
            jsonResponse.put("think", thinkContent);
        } else {
            jsonResponse.put("think", null); // Handle missing <think> tags
        }

        // Extract content that is in JSON format
        int jsonStart = response.indexOf("```json") + 7; // Start after ```json
        int jsonEnd = response.lastIndexOf("```");       // End before ```
        if (jsonStart != -1 && jsonEnd != -1 && jsonStart < jsonEnd) {
            String jsonContent = response.substring(jsonStart, jsonEnd).trim();
            try {
                // Convert JSON string to Map using Jackson ObjectMapper
                ObjectMapper objectMapper = new ObjectMapper();
                Map<String, Object> dataContent = objectMapper.readValue(jsonContent, Map.class);
                jsonResponse.put("data", dataContent);
            } catch (Exception e) {
                jsonResponse.put("data", null); // Handle invalid JSON
                System.err.println("Invalid JSON format in the response: " + e.getMessage());
            }
        } else {
            jsonResponse.put("data", null); // Handle missing JSON
        }

        return jsonResponse;
    }

    @Override
    public Map<String, Object> generateResumeResponse(MultipartFile file) throws IOException {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'generateResumeResponse'");
    }

    // MongoDB CRUD operations
    @Override
    public Resume saveResume(Resume resume) {
        return resumeRepository.save(resume);
    }

    @Override
    public List<Resume> getAllResumes() {
        return resumeRepository.findAllByOrderByCreatedAtDesc();
    }

    @Override
    public Resume getResumeById(String id) {
        Optional<Resume> resume = resumeRepository.findById(id);
        return resume.orElse(null);
    }

    @Override
    public Resume updateResume(String id, Resume resume) {
        if (resumeRepository.existsById(id)) {
            resume.setId(id);
            return resumeRepository.save(resume);
        }
        return null;
    }

    @Override
    public void deleteResume(String id) {
        resumeRepository.deleteById(id);
    }

    // User-specific operations
    @Override
    public String getUserIdFromToken(String token) {
        // This is a simplified implementation. In a real application, you would:
        // 1. Validate the JWT token
        // 2. Extract the user ID from the token claims
        // For now, we'll return a placeholder or use the token as user ID
        return token; // Simplified - replace with actual JWT parsing
    }

    @Override
    public Resume getResumeByUserId(String userId) {
        // Find the most recent resume for this user
        // This assumes the Resume model has a userId field
        // If not, you'll need to add it to the Resume model
        List<Resume> userResumes = resumeRepository.findByUserId(userId);
        if (userResumes != null && !userResumes.isEmpty()) {
            return userResumes.get(0); // Return the most recent one
        }
        return null;
    }

    @Override
    public Resume saveResumeForUser(String userId, Resume resume) {
        // Set the user ID on the resume before saving
        // This assumes the Resume model has a setUserId method
        resume.setUserId(userId);
        return resumeRepository.save(resume);
    }
}
