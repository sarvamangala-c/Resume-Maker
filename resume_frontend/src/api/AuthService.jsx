import axios from "axios";

// Use relative path to leverage Vite proxy
const API_BASE_URL = "/api/v1";

// Auth API for authentication endpoints
const authAPI = axios.create({
  baseURL: `${API_BASE_URL}/auth`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  timeout: 10000
});

// User API for user management endpoints
const userAPI = axios.create({
  baseURL: `${API_BASE_URL}/user`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  timeout: 10000
});

// Add request interceptor to include the auth token for both APIs
const addAuthToken = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

authAPI.interceptors.request.use(addAuthToken);
userAPI.interceptors.request.use(addAuthToken);

// Add response interceptor to handle 401 errors for both APIs
const handleAuthError = (error) => {
  if (error.response?.status === 401) {
    // Handle unauthorized - just remove token, don't redirect
    localStorage.removeItem('token');
    delete authAPI.defaults.headers.common['Authorization'];
    delete userAPI.defaults.headers.common['Authorization'];
  }
  return Promise.reject(error);
};

authAPI.interceptors.response.use(
  (response) => {
    // If the response contains a token, store it
    if (response.data?.token) {
      const token = response.data.token;
      localStorage.setItem('token', token);
      authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      userAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    return response;
  },
  handleAuthError
);

userAPI.interceptors.response.use(null, handleAuthError);

// Helper function to set the auth token
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
    authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    userAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    localStorage.removeItem('token');
    delete authAPI.defaults.headers.common['Authorization'];
    delete userAPI.defaults.headers.common['Authorization'];
  }
};

// Helper function to get the auth token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Initialize with token if it exists
const token = localStorage.getItem('token');
if (token) {
  authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  userAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// API methods
export const login = async (credentials) => {
  try {
    console.log('[AuthService] Login credentials being sent:', credentials);
    console.log('[AuthService] Original email:', credentials.email);
    
    // Send full email as username for backend authentication by email
    const username = credentials.email;
    console.log('[AuthService] Using full email as username for login:', username);
    console.log('[AuthService] Sending password:', credentials.password ? '[HIDDEN]' : 'NOT_PROVIDED');
    
    // Use Vite proxy to forward requests to backend
    const response = await authAPI.post("/signin", {
      username: username, // Full email
      password: credentials.password
    });
    
    console.log('[AuthService] Login response status:', response.status);
    console.log('[AuthService] Login response data:', response.data);
    console.log('[AuthService] Login response headers:', response.headers);
    
    // Handle JwtResponse format from AuthController
    if (response.data.token) {
      setAuthToken(response.data.token);
      
      // Fetch full user data after successful login
      try {
        console.log('[AuthService] Attempting to fetch full user data...');
        const fullUserData = await getCurrentUser();
        console.log('[AuthService] Full user data fetched successfully:', fullUserData);
        console.log('[AuthService] Full user data keys:', Object.keys(fullUserData || {}));
        console.log('[AuthService] Full user data firstName:', fullUserData?.firstName);
        console.log('[AuthService] Full user data lastName:', fullUserData?.lastName);
        
        return {
          token: response.data.token,
          user: fullUserData // This will include firstName, lastName, etc.
        };
      } catch (fetchError) {
        console.log('[AuthService] Could not fetch full user data, using basic info:', fetchError);
        console.log('[AuthService] Fetch error details:', fetchError.response?.data || fetchError.message);
        // Fallback to basic user data if full fetch fails
        return {
          token: response.data.token,
          user: {
            id: response.data.id,
            username: response.data.username,
            email: response.data.email
          }
        };
      }
    }
    
    return response.data;
  } catch (error) {
    console.error('[AuthService] Login error:', error.response?.data || error.message);
    throw error;
  }
};

export const register = async (userData) => {
  try {
    console.log('[AuthService] Register user data being sent:', userData);
    
    // Ensure proper data formatting - remove any undefined/null values
    const cleanUserData = Object.fromEntries(
      Object.entries(userData).filter(([_, value]) => value !== undefined && value !== null && value !== '')
    );
    
    console.log('[AuthService] Clean user data:', cleanUserData);
    
    // Use Vite proxy to forward requests to backend
    const response = await authAPI.post("/signup", cleanUserData);
    
    console.log('[AuthService] Register response status:', response.status);
    console.log('[AuthService] Register response data:', response.data);
    
    if (response.data.token) {
      setAuthToken(response.data.token);
    }
    return response.data;
  } catch (error) {
    console.log('[AuthService] Register error:', error.response?.data || error.message);
    console.log('[AuthService] Error status:', error.response?.status);
    console.log('[AuthService] Error headers:', error.response?.headers);
    
    // Create a custom error object that preserves the original error structure
    const customError = new Error(error.response?.data?.message || error.message || 'Registration failed');
    customError.response = error.response;
    customError.status = error.response?.status;
    customError.code = error.code;
    throw customError;
  }
};

// Get current user data
export const getCurrentUser = async () => {
  try {
    console.log('[AuthService] getCurrentUser called');
    const token = getAuthToken();
    console.log('[AuthService] Token available:', !!token);
    console.log('[AuthService] Token value:', token ? token.substring(0, 20) + '...' : 'null');
    
    if (!token) {
      console.log('[AuthService] No token found, throwing error');
      throw new Error('No authentication token found');
    }

    console.log('[AuthService] Making API call to /me');
    const response = await userAPI.get('/me');
    console.log('[AuthService] getCurrentUser response status:', response.status);
    console.log('[AuthService] getCurrentUser response data:', response.data);
    
    return response.data;
  } catch (error) {
    console.log('[AuthService] getCurrentUser error:', error);
    console.log('[AuthService] Error response:', error.response?.data);
    console.log('[AuthService] Error status:', error.response?.status);
    throw error;
  }
};

export const logout = async () => {
  try {
    // No need to call a logout endpoint since we're using JWT
    localStorage.removeItem('token');
    delete authAPI.defaults.headers.common['Authorization'];
    delete userAPI.defaults.headers.common['Authorization'];
    return { success: true, message: 'Logged out successfully' };
  } catch (error) {
    // Create a custom error object that preserves the original error structure
    const customError = new Error(error.message || 'Logout failed');
    customError.response = error.response;
    customError.status = error.response?.status;
    customError.code = error.code;
    throw customError;
  }
};
