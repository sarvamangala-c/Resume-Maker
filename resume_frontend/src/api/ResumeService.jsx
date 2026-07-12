import axios from "axios";

// Use Vite proxy to forward /api requests to backend
export const baseURL = "/";

export const axiosInstance = axios.create({
  baseURL: baseURL,
});

// Add request interceptor to include the auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      if (config.headers.set) {
        config.headers.set('Authorization', `Bearer ${token}`);
      } else {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle 401 errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - remove token
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export const generateResume = async (description) => {
  const response = await axiosInstance.post(
    "/api/resume/generate",
    {
      userDescription: description,
    },
    {
      timeout: 30000, // 30 seconds timeout
    }
  );

  return response.data;
};

// Fetch user's saved resume data from backend
export const getUserResumeData = async () => {
  const response = await axiosInstance.get(
    "/api/mongo/resumes/user",
    {
      timeout: 10000, // 10 seconds timeout
    }
  );

  return response.data;
};

// Save user's resume data to backend
export const saveUserResumeData = async (resumeData) => {
  const response = await axiosInstance.post(
    "/api/mongo/resumes/user",
    resumeData,
    {
      timeout: 10000, // 10 seconds timeout
    }
  );

  return response.data;
};