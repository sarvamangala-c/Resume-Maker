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

1. **Java 17+** - Required for the Spring Boot backend
2. **Node.js 16+** - Required for the React frontend
3. **MongoDB** - Database for storing resume data
4. **Maven** - For building the backend (optional, JAR is included)

## Quick Start

### Method 1: Using the Master Startup Script (Recommended)

1. Navigate to the project root directory:
   ```bash
   cd "D:\resume maker"
   ```

2. Run the master startup script:
   ```bash
   start-app.bat
   ```

This will automatically start both the backend and frontend servers in separate windows.

### Method 2: Manual Startup

#### Starting the Backend

1. Navigate to the backend directory:
   ```bash
   cd "D:\resume maker\resume-ai-backend"
   ```

2. Run the backend startup script:
   ```bash
   start-backend.bat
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
   - Ensure Java 17+ is installed and in your PATH
   - Check if the JAR file exists in `resume-ai-backend/target/`
   - Verify port 9000 is not already in use

2. **Frontend won't start**
   - Ensure Node.js 16+ is installed
   - Run `npm install` in the frontend directory if dependencies are missing
   - Verify port 5173 is not already in use

3. **MongoDB Connection Issues**
   - Ensure MongoDB is running on the default port (27017)
   - Check the MongoDB URI in `application.properties`
   - Verify MongoDB credentials if using authentication

4. **Sample Data Not Loading**
   - This is normal behavior when the backend is offline
   - The application will automatically load sample data for guest users
   - Check browser console for any errors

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

- Server port
- MongoDB connection
- JWT settings
- CORS settings

### Frontend Configuration

Edit `resume_frontend/vite.config.js` to configure:

- Development server port
- API proxy settings
- Build options

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are installed
3. Check the console logs in both frontend and backend
4. Ensure MongoDB is running and accessible

## License

This project is for educational and demonstration purposes.
