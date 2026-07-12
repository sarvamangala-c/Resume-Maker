# Resume Maker Application

A full-stack resume builder application with AI-powered resume generation capabilities.

## Features

- **Resume Builder**: Create professional resumes with an intuitive form interface
- **AI-Powered Generation**: Generate resume content using AI (requires backend)
- **Multiple Templates**: Choose from different resume templates
- **User Authentication**: Secure login and registration system
- **Data Persistence**: Save and load your resume data
- **Sample Data**: Pre-filled sample data for quick testing

## Prerequisites

Before running the application, ensure you have the following installed:

1. **Java 21+** - Required for the Spring Boot backend (Download from Microsoft or Oracle)
2. **Node.js 16+** - Required for the React frontend
3. **MongoDB Atlas** - Cloud database (configured in application.properties)
4. **Maven** - For building the backend (optional, can be downloaded if needed)

## Quick Start

### Method 1: Manual Startup (Current Recommended Method)

#### Starting the Backend

1. Navigate to the backend directory:
   ```bash
   cd "D:\resume maker\resume-ai-backend"
   ```

2. Build the backend with Maven:
   ```bash
   mvn clean package
   ```

3. Run the backend JAR file:
   ```bash
   java -jar target\resume-ai-backend-0.0.1-SNAPSHOT.jar
   ```

#### Starting the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd "D:\resume maker\resume_frontend"
   ```

2. Run the frontend startup script:
   ```bash
   start-frontend.bat
   ```

### Method 2: Using Individual Startup Scripts

#### Starting the Backend
```bash
cd "D:\resume maker\resume-ai-backend"
run.bat
```

#### Starting the Frontend
```bash
cd "D:\resume maker\resume_frontend"
start-frontend.bat
```

## Accessing the Application

Once both servers are running:

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:9000](http://localhost:9000)

## Application Structure

```
resume maker/
├── resume-ai-backend/          # Spring Boot backend
│   ├── src/main/java/         # Java source code
│   ├── target/                # Built JAR file
│   └── start-backend.bat      # Backend startup script
├── resume_frontend/           # React frontend
│   ├── src/                   # React source code
│   ├── public/                # Static files
│   └── start-frontend.bat     # Frontend startup script
├── start-app.bat             # Master startup script
└── README.md                 # This file
```

## Troubleshooting

### Common Issues

1. **Backend won't start**
   - Ensure Java 21+ is installed and JAVA_HOME is configured
   - Check if Maven is installed if building from source
   - Verify port 9000 is not already in use
   - Check that MongoDB Atlas connection is working

2. **Frontend won't start**
   - Ensure Node.js 16+ is installed
   - Run `npm install` in the frontend directory if dependencies are missing
   - Verify port 5173 is not already in use

3. **MongoDB Connection Issues**
   - The application uses MongoDB Atlas cloud database
   - Check the MongoDB URI in `application.properties`
   - Ensure network connectivity to MongoDB Atlas
   - Verify MongoDB Atlas credentials are correct

4. **Authentication Errors (401 Unauthorized)**
   - The security configuration has been updated to allow public access to resume endpoints
   - If you encounter 401 errors, check SecurityConfig.java
   - Ensure `/api/mongo/**` endpoints are in the permitAll list

5. **Build Errors**
   - If Maven build fails, ensure Java 21 is properly installed
   - Check that JAVA_HOME environment variable is set correctly
   - Try running Maven with elevated permissions

### Testing the Application

1. **Without Backend**: The application will work with sample data
2. **With Backend**: Full functionality including user authentication and data persistence

### API Endpoints

- `GET /api/health` - Health check
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/user/me` - Get current user
- `GET /api/mongo/resumes/user` - Get user's resume data
- `POST /api/mongo/resumes` - Save user's resume data

## Development

### Building the Backend

If you need to rebuild the backend JAR file:

```bash
cd "D:\resume maker\resume-ai-backend"
mvn clean package
```

### Frontend Development

For development with hot reload:

```bash
cd "D:\resume maker\resume_frontend"
npm run dev
```

### Building for Production

```bash
cd "D:\resume maker\resume_frontend"
npm run build
```

## Configuration

### Backend Configuration

Edit `resume-ai-backend/src/main/resources/application.properties` to configure:

- Server port (default: 9000)
- MongoDB connection (currently configured for MongoDB Atlas)
- JWT settings
- CORS settings

**Current Configuration:**
- MongoDB Atlas connection is active
- JWT authentication is temporarily disabled for development
- All public endpoints are accessible without authentication

### Frontend Configuration

Edit `resume_frontend/vite.config.js` to configure:

- Development server port (default: 5173)
- API proxy settings
- Build options

### Security Configuration

The application security is configured in `SecurityConfig.java`:

- Authentication filter is currently disabled for development
- Public endpoints include `/api/v1/auth/**`, `/api/resume/**`, `/api/mongo/**`
- CORS is configured for localhost:5173 and localhost:5174

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check the console logs in both frontend and backend
4. Ensure MongoDB Atlas is accessible from your network

## Current Setup Status

**Recent Changes Made:**
- Updated Java requirement from 17+ to 21+ (Spring Boot 3.4.2 requirement)
- Configured MongoDB Atlas cloud database connection
- Temporarily disabled JWT authentication filter for development
- Updated security configuration to allow public access to resume endpoints
- Fixed compilation errors in SecurityConfig.java

**Known Issues:**
- MongoDB DNS resolution may occasionally fail but typically recovers
- Some endpoints may show DNS warnings in logs but function correctly
- Authentication is currently disabled for development purposes

**Deployment Notes:**
- For production deployment, re-enable JWT authentication
- Update MongoDB credentials for production environment
- Configure proper CORS settings for production domains
- Enable security filters for protected endpoints

## License

This project is for educational and demonstration purposes.
