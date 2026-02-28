# Resume Maker API - Postman Collection Guide

## Base URL
```
http://localhost:4000
```

## Authentication
Most endpoints require authentication via JWT token stored in cookies. The token is automatically set when you login/register successfully.

---

## API Endpoints

### 1. Root Endpoint
**GET** `/`
- **Description**: API information and available endpoints
- **Authentication**: None required
- **Expected Response**:
```json
{
  "success": true,
  "message": "Resume Maker Backend API",
  "version": "1.0.0",
  "endpoints": {
    "test": "GET /api/v1/page/test",
    "dbStatus": "GET /api/v1/page/db-status",
    "createUser": "POST /api/v1/page/create-user",
    "users": "GET /api/v1/page/users",
    "testLogin": "POST /api/v1/page/test-login",
    "realLogin": "POST /api/v1/page/login-home"
  }
}
```

---

### 2. User Authentication Endpoints

#### 2.1 Register User
**POST** `/api/v1/user/register`
- **Description**: Register a new user
- **Authentication**: None required
- **Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "1234567890",
  "password": "password123"
}
```
- **Expected Success Response (201)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "64f8a9b8c1d2e3f4a5b6c7d8",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
- **Expected Error Responses**:
  - **400 (Missing Fields)**:
    ```json
    {
      "success": false,
      "message": "Please fill all fields"
    }
    ```
  - **400 (User Already Exists)**:
    ```json
    {
      "success": false,
      "message": "User already exists with this email"
    }
    ```

#### 2.2 Login User
**POST** `/api/v1/user/login`
- **Description**: Login existing user
- **Authentication**: None required
- **Request Body**:
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "User logged in successfully",
  "user": {
    "id": "64f8a9b8c1d2e3f4a5b6c7d8",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```
- **Expected Error Responses**:
  - **400 (Missing Credentials)**:
    ```json
    {
      "success": false,
      "message": "Please provide email and password"
    }
    ```
  - **401 (Invalid Credentials)**:
    ```json
    {
      "success": false,
      "message": "Invalid email or password"
    }
    ```

#### 2.3 Logout User
**GET** `/api/v1/user/logout`
- **Description**: Logout current user
- **Authentication**: Required (JWT token)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "User logged out successfully"
}
```

#### 2.4 Get User Profile
**GET** `/api/v1/user/me`
- **Description**: Get current user's profile
- **Authentication**: Required (JWT token)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "user": {
    "id": "64f8a9b8c1d2e3f4a5b6c7d8",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "role": "user"
  }
}
```

---

### 3. Message Endpoints

#### 3.1 Send Message
**POST** `/api/v1/message/send`
- **Description**: Send a message to another user
- **Authentication**: Required (JWT token)
- **Request Body**:
```json
{
  "recipientEmail": "jane.doe@example.com",
  "subject": "Hello from John",
  "content": "I wanted to connect with you regarding the resume project.",
  "priority": "medium"
}
```
- **Expected Success Response (201)**:
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "_id": "64f8a9b8c1d2e3f4a5b6c7d9",
    "sender": {
      "_id": "64f8a9b8c1d2e3f4a5b6c7d8",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com"
    },
    "recipient": {
      "_id": "64f8a9b8c1d2e3f4a5b6c7da",
      "firstName": "Jane",
      "lastName": "Doe",
      "email": "jane.doe@example.com"
    },
    "subject": "Hello from John",
    "content": "I wanted to connect with you regarding the resume project.",
    "priority": "medium",
    "isRead": false,
    "createdAt": "2023-09-08T12:34:56.789Z",
    "updatedAt": "2023-09-08T12:34:56.789Z"
  }
}
```
- **Expected Error Responses**:
  - **400 (Missing Fields)**:
    ```json
    {
      "success": false,
      "message": "Recipient email, subject, and content are required"
    }
    ```
  - **404 (Recipient Not Found)**:
    ```json
    {
      "success": false,
      "message": "Recipient not found"
    }
    ```
  - **400 (Send to Self)**:
    ```json
    {
      "success": false,
      "message": "Cannot send message to yourself"
    }
    ```

#### 3.2 Get Inbox Messages
**GET** `/api/v1/message/inbox`
- **Description**: Get all messages for authenticated user (inbox)
- **Authentication**: Required (JWT token)
- **Query Parameters**:
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Messages per page (default: 10)
  - `unreadOnly` (optional): Filter unread messages only (default: false)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "messages": [
    {
      "_id": "64f8a9b8c1d2e3f4a5b6c7d9",
      "sender": {
        "_id": "64f8a9b8c1d2e3f4a5b6c7da",
        "firstName": "Jane",
        "lastName": "Doe",
        "email": "jane.doe@example.com"
      },
      "recipient": {
        "_id": "64f8a9b8c1d2e3f4a5b6c7d8",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com"
      },
      "subject": "Re: Hello from John",
      "content": "Thanks for reaching out! I'd love to collaborate.",
      "priority": "medium",
      "isRead": false,
      "createdAt": "2023-09-08T13:45:12.345Z",
      "updatedAt": "2023-09-08T13:45:12.345Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalMessages": 1,
    "messagesPerPage": 10
  }
}
```

#### 3.3 Get Sent Messages
**GET** `/api/v1/message/sent`
- **Description**: Get all messages sent by authenticated user
- **Authentication**: Required (JWT token)
- **Query Parameters**:
  - `page` (optional): Page number (default: 1)
  - `limit` (optional): Messages per page (default: 10)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "messages": [
    {
      "_id": "64f8a9b8c1d2e3f4a5b6c7d9",
      "sender": {
        "_id": "64f8a9b8c1d2e3f4a5b6c7d8",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com"
      },
      "recipient": {
        "_id": "64f8a9b8c1d2e3f4a5b6c7da",
        "firstName": "Jane",
        "lastName": "Doe",
        "email": "jane.doe@example.com"
      },
      "subject": "Hello from John",
      "content": "I wanted to connect with you regarding the resume project.",
      "priority": "medium",
      "isRead": false,
      "createdAt": "2023-09-08T12:34:56.789Z",
      "updatedAt": "2023-09-08T12:34:56.789Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 1,
    "totalMessages": 1,
    "messagesPerPage": 10
  }
}
```

#### 3.4 Get Message by ID
**GET** `/api/v1/message/:messageId`
- **Description**: Get specific message by ID
- **Authentication**: Required (JWT token)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": {
    "_id": "64f8a9b8c1d2e3f4a5b6c7d9",
    "sender": {
      "_id": "64f8a9b8c1d2e3f4a5b6c7da",
      "firstName": "Jane",
      "lastName": "Doe",
      "email": "jane.doe@example.com"
    },
    "recipient": {
      "_id": "64f8a9b8c1d2e3f4a5b6c7d8",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com"
    },
    "subject": "Re: Hello from John",
    "content": "Thanks for reaching out! I'd love to collaborate.",
    "priority": "medium",
    "isRead": false,
    "createdAt": "2023-09-08T13:45:12.345Z",
    "updatedAt": "2023-09-08T13:45:12.345Z"
  }
}
```

#### 3.5 Mark Message as Read
**PATCH** `/api/v1/message/:messageId/read`
- **Description**: Mark message as read
- **Authentication**: Required (JWT token)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "Message marked as read"
}
```

#### 3.6 Delete Message
**DELETE** `/api/v1/message/:messageId`
- **Description**: Delete message
- **Authentication**: Required (JWT token)
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "Message deleted successfully"
}
```

---

### 4. Page Endpoints

#### 4.1 Test Endpoint
**GET** `/api/v1/page/test`
- **Description**: Test backend server (no database required)
- **Authentication**: None required
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "Backend server is working!",
  "timestamp": "2023-09-08T12:34:56.789Z",
  "server": "Node.js Express",
  "port": 4000
}
```

#### 4.2 Test Login
**POST** `/api/v1/page/test-login`
- **Description**: Test login simulation (no database required)
- **Authentication**: None required
- **Request Body**:
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "Test login successful - Welcome to Home Page",
  "user": {
    "id": "test_user_123",
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com"
  },
  "token": "test_jwt_token_123456789",
  "homePage": {
    "welcomeMessage": "Welcome back, Test User!",
    "features": [
      "Generate AI-powered resumes",
      "Send messages to other users",
      "Manage your profile",
      "View your resume history"
    ],
    "quickActions": [
      {
        "title": "Generate Resume",
        "description": "Create a new resume with AI assistance",
        "endpoint": "/api/v1/resume/generate"
      },
      {
        "title": "Send Message",
        "description": "Send a message to another user",
        "endpoint": "/api/v1/message/send"
      }
    ]
  }
}
```
- **Expected Error Response (400)**:
  ```json
  {
    "success": false,
    "message": "Email and password required"
  }
  ```

#### 4.3 Database Status
**GET** `/api/v1/page/db-status`
- **Description**: Check MongoDB connection status
- **Authentication**: None required
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "Database connection successful",
  "connection": {
    "state": 1,
    "stateName": "connected",
    "readyState": "connected",
    "host": "localhost",
    "port": 27017,
    "name": "resume_maker_db"
  }
}
```
- **Expected Error Response (500)**:
  ```json
  {
    "success": false,
    "message": "Database not connected",
    "connectionState": 0
  }
  ```

#### 4.4 Create Test User
**POST** `/api/v1/page/create-user`
- **Description**: Create a test user in database
- **Authentication**: None required
- **Expected Success Response (201)**:
```json
{
  "success": true,
  "message": "Test user created successfully in MongoDB!",
  "user": {
    "id": "64f8a9b8c1d2e3f4a5b6c7d8",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@test.com",
    "createdAt": "2023-09-08T12:34:56.789Z"
  },
  "database": {
    "name": "resume_maker_db",
    "host": "localhost",
    "port": 27017
  }
}
```
- **Expected Error Response (500)**:
  ```json
  {
    "success": false,
    "message": "Error creating user",
    "error": "Error details...",
    "connectionState": 0
  }
  ```

#### 4.5 Get All Users
**GET** `/api/v1/page/users`
- **Description**: Get all users from database
- **Authentication**: None required
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "count": 2,
  "users": [
    {
      "_id": "64f8a9b8c1d2e3f4a5b6c7d8",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@test.com",
      "phone": "1234567890",
      "role": "user",
      "createdAt": "2023-09-08T12:34:56.789Z",
      "updatedAt": "2023-09-08T12:34:56.789Z"
    },
    {
      "_id": "64f8a9b8c1d2e3f4a5b6c7d9",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane.smith@test.com",
      "phone": "0987654321",
      "role": "user",
      "createdAt": "2023-09-08T13:45:12.345Z",
      "updatedAt": "2023-09-08T13:45:12.345Z"
    }
  ]
}
```

#### 4.6 Login and Home
**POST** `/api/v1/page/login-home`
- **Description**: Login and get home page data (requires MongoDB)
- **Authentication**: None required
- **Request Body**:
```json
{
  "email": "john.doe@example.com",
  "password": "password123"
}
```
- **Expected Success Response (200)**:
```json
{
  "success": true,
  "message": "Login successful - Welcome to Home Page",
  "user": {
    "id": "64f8a9b8c1d2e3f4a5b6c7d8",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "homePage": {
    "welcomeMessage": "Welcome back, John!",
    "features": [
      "Generate AI-powered resumes",
      "Send messages to other users",
      "Manage your profile",
      "View your resume history"
    ],
    "quickActions": [
      {
        "title": "Generate Resume",
        "description": "Create a new resume with AI assistance",
        "endpoint": "/api/v1/resume/generate"
      },
      {
        "title": "Send Message",
        "description": "Send a message to another user",
        "endpoint": "/api/v1/message/send"
      }
    ]
  }
}
```
- **Expected Error Responses**:
  - **400 (Missing Credentials)**:
    ```json
    {
      "success": false,
      "message": "Please provide email and password"
    }
    ```
  - **401 (Invalid Credentials)**:
    ```json
    {
      "success": false,
      "message": "Invalid email or password"
    }
    ```

---

## Testing Sequence

### 1. Basic Server Test
1. **GET** `/` - Verify API is running
2. **GET** `/api/v1/page/test` - Verify backend functionality

### 2. Database Connection Test
1. **GET** `/api/v1/page/db-status` - Check MongoDB connection
2. **POST** `/api/v1/page/create-user` - Create test user
3. **GET** `/api/v1/page/users` - Verify user creation

### 3. Authentication Flow
1. **POST** `/api/v1/user/register` - Register new user
2. **POST** `/api/v1/user/login` - Login with registered user
3. **GET** `/api/v1/user/me` - Get user profile (requires auth)
4. **GET** `/api/v1/user/logout` - Logout user

### 4. Message System Test
1. **POST** `/api/v1/message/send` - Send message to another user
2. **GET** `/api/v1/message/inbox` - Check inbox
3. **GET** `/api/v1/message/sent` - Check sent messages
4. **GET** `/api/v1/message/:messageId` - Get specific message
5. **PATCH** `/api/v1/message/:messageId/read` - Mark as read
6. **DELETE** `/api/v1/message/:messageId` - Delete message

### 5. Test Endpoints
1. **POST** `/api/v1/page/test-login` - Test login simulation
2. **POST** `/api/v1/page/login-home` - Real login with home page data

---

## Postman Collection Setup

1. **Create New Collection**: Name it "Resume Maker API"
2. **Set Base URL**: `http://localhost:4000`
3. **Add Authorization**: 
   - Type: Bearer Token
   - Token: `{{token}}` (for authenticated endpoints)
4. **Create Environment Variables**:
   - `baseUrl`: `http://localhost:4000`
   - `token`: (will be set after login)
   - `userId`: (will be set after login)

5. **Test Scripts**: Add the following to login/register requests to save token:

```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Save token", function () {
    var jsonData = pm.response.json();
    pm.environment.set("token", jsonData.token);
    pm.environment.set("userId", jsonData.user.id);
});
```

---

## Common Issues and Solutions

### 1. Database Connection Issues
- **Symptom**: 500 errors on database endpoints
- **Solution**: Check MongoDB is running on port 27017
- **Test**: Use `/api/v1/page/db-status` to verify connection

### 2. Authentication Issues
- **Symptom**: 401 errors on protected endpoints
- **Solution**: Ensure token is properly set in cookies
- **Test**: Use `/api/v1/user/me` to verify authentication

### 3. CORS Issues
- **Symptom**: Network errors in browser
- **Solution**: Ensure frontend URL is properly configured in backend
- **Check**: `FRONTEND_URL` environment variable

### 4. Validation Errors
- **Symptom**: 400 errors with validation messages
- **Solution**: Check all required fields are provided
- **Review**: Request body format matches expected schema
