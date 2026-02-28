package com.resume.backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(classes = com.service.backend.ResumeAiBackendApplication.class)
class ResumeAiBackendApplicationTests {

	@Test
	void contextLoads() {
		// This test verifies that the Spring application context loads successfully
		// We don't need to call the actual service method for context loading test
	}

}
