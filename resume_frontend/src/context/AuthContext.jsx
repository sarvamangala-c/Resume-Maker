import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from "react";
import { getCurrentUser, login as loginService, register as registerService, logout as logoutService, setAuthToken } from "../api/AuthService";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState(null);
  const authCheckTimeout = useRef(null); // Timeout for debouncing
  const hasInitialized = useRef(false); // Track if we've already initialized

  const checkAuthStatus = useCallback(async () => {
    console.log(' [AuthContext] checkAuthStatus called');

    // Skip API call if no token exists - user is a guest
    const token = localStorage.getItem('token');
    if (!token) {
      console.log(' [AuthContext] No token found - user is a guest');
      setCurrentUser(null);
      setIsAuthenticated(false);
      setError(null);
      setLoading(false);
      return;
    }

    try {
      console.log(' [AuthContext] Making API call to getCurrentUser');
      const response = await getCurrentUser();
      console.log(' [AuthContext] getCurrentUser response:', response);

      // Handle null response (no token or invalid token)
      if (response === null) {
        console.log(' [AuthContext] No valid user session - user not logged in');
        setCurrentUser(null);
        setIsAuthenticated(false);
        setError(null);
      } else {
        console.log(' [AuthContext] User authenticated:', response);
        setCurrentUser(response.user || response);
        setIsAuthenticated(true);
        setError(null);
      }
    } catch (err) {
      console.log(' [AuthContext] Authentication failed:', err.message || 'No error message');
      console.log(' [AuthContext] Error response status:', err.response?.status);

      // 401 is expected for unauthenticated users - not an error
      // Check both object response status and string error message
      const is401Error = err.response?.status === 401 ||
                        err.status === 401 ||
                        (typeof err === 'string' && err.includes('401')) ||
                        (err.message && err.message.includes('401')) ||
                        (err.toString && err.toString().includes('401')) ||
                        (err.message && err.message.includes('No authentication token found'));

      if (is401Error) {
        console.log(' [AuthContext] User not authenticated - this is expected for guest users');
        setCurrentUser(null);
        setIsAuthenticated(false);
        setError(null);
      } else {
        // Check if err is defined before accessing its properties
        const errorMessage = err ? (err.message || err) : 'Unknown authentication error';
        console.error(' [AuthContext] Unexpected auth error:', errorMessage);
        setError(errorMessage);
        setCurrentUser(null);
        setIsAuthenticated(false);
      }
    } finally {
      console.log(' [AuthContext] checkAuthStatus completed, loading set to false');
      setLoading(false);
    }
  }, []); // Empty dependencies - function is stable

  useEffect(() => {
    console.log(' [AuthContext] Initializing AuthProvider');
    checkAuthStatus();
  }, []); // Empty dependencies - only run once

  const login = async (credentials) => {
    try {
      console.log(' [AuthContext] Attempting login');
      const response = await loginService(credentials);
      console.log(' [AuthContext] Login successful - full response:', response);
      console.log(' [AuthContext] Login response.user:', response.user);
      console.log(' [AuthContext] Login response keys:', Object.keys(response));
      
      setCurrentUser(response.user || response);
      console.log(' [AuthContext] setCurrentUser called with:', response.user || response);
      setIsAuthenticated(true);
      setError(null);
      
      // Store token
      if (response.accessToken) {
        setAuthToken(response.accessToken);
        localStorage.setItem('token', response.accessToken);
      } else if (response.token) {
        setAuthToken(response.token);
        localStorage.setItem('token', response.token);
      }
      
      // Let the Login component handle the toast notifications to avoid duplicates
      return response;
    } catch (err) {
      console.error(' [AuthContext] Login failed:', err);
      setError(err.message);
      
      // Let the Login component handle the toast notifications to avoid duplicates
      throw err;
    }
  };

  const register = async (userData) => {
    try {
      console.log(' [AuthContext] Attempting registration');
      const response = await registerService(userData);
      console.log(' [AuthContext] Registration successful');
      
      setCurrentUser(response.user || response);
      setIsAuthenticated(true);
      setError(null);
      
      // Store token
      if (response.accessToken) {
        setAuthToken(response.accessToken);
        localStorage.setItem('token', response.accessToken);
      } else if (response.token) {
        setAuthToken(response.token);
        localStorage.setItem('token', response.token);
      }
      
      toast.success('Registration successful!');
      return response;
    } catch (err) {
      console.error(' [AuthContext] Registration failed:', err);
      setError(err.message);
      toast.error(err.message || 'Registration failed');
      throw err;
    }
  };

  const logout = useCallback(() => {
    console.log(' [AuthContext] Logging out');
    logoutService();
    setCurrentUser(null);
    setIsAuthenticated(false);
    setError(null);
    localStorage.removeItem('token');
    setAuthToken(null);
    toast.success('Logged out successfully');
  }, []);

  // Provide both currentUser and user for compatibility
  const value = {
    currentUser,
    user: currentUser, // Alias for compatibility
    loading,
    isAuthenticated,
    error,
    login,
    register,
    logout,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
