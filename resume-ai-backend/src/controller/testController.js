// Simple test endpoint without MongoDB dependency
export const testEndpoint = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend server is working!",
    timestamp: new Date().toISOString(),
    server: "Node.js Express",
    port: process.env.PORT || 4000
  });
};

// Test endpoint with login simulation (no database)
export const testLogin = (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password required"
    });
  }

  // Simulate successful login without database
  res.status(200).json({
    success: true,
    message: "Test login successful - Welcome to Home Page",
    user: {
      id: "test_user_123",
      firstName: "Test",
      lastName: "User",
      email: email
    },
    token: "test_jwt_token_123456789",
    homePage: {
      welcomeMessage: `Welcome back, Test User!`,
      features: [
        "Generate AI-powered resumes",
        "Send messages to other users", 
        "Manage your profile",
        "View your resume history"
      ],
      quickActions: [
        {
          title: "Generate Resume",
          description: "Create a new resume with AI assistance",
          endpoint: "/api/v1/resume/generate"
        },
        {
          title: "Send Message", 
          description: "Send a message to another user",
          endpoint: "/api/v1/message/send"
        }
      ],
      stats: {
        totalUsers: 1,
        userJoinDate: new Date().toISOString()
      }
    }
  });
};
