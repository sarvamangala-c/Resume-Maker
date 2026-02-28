import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes, Navigate, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Root from "./pages/Root";
import GenerateResume from "./pages/GenerateResume";
import ResumePreview from "./pages/ResumePreview";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LandingPage from "./pages/LandingPage";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Public route wrapper
const PublicRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  console.log('🔍 PublicRoute Debug:', {
    currentUser: currentUser?.email,
    loading,
    pathname: location.pathname,
    shouldRedirect: currentUser && location.pathname !== "/" && location.pathname !== "/register" && location.pathname !== "/login"
  });

  if (loading) {
    return <div>Loading...</div>;
  }

  // Allow authenticated users to see the landing page (/), register page, and login page
  // But redirect from other public routes if they exist
  if (currentUser && location.pathname !== "/" && location.pathname !== "/register" && location.pathname !== "/login") {
    console.log('🔄 Redirecting authenticated user from', location.pathname, 'to /app');
    return <Navigate to="/app" state={{ from: location }} replace />;
  }

  console.log('✅ Showing public page:', location.pathname);
  return children;
};

// Protected layout component
const ProtectedLayout = () => {
  return (
    <ProtectedRoute>
      <Root />
    </ProtectedRoute>
  );
};

// Public layout component
const PublicLayout = ({ children }) => {
  return (
    <PublicRoute>
      {children}
    </PublicRoute>
  );
};

function App() {
  console.log('🌐 App component loaded - Current URL:', window.location.href);
  
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={
            <PublicLayout>
              <LandingPage />
            </PublicLayout>
          } />
          
          <Route path="/login" element={
            <PublicLayout>
              <Login />
            </PublicLayout>
          } />
          
          <Route path="/register" element={
            <PublicLayout>
              <Register />
            </PublicLayout>
          } />
          
          {/* Protected routes */}
          <Route path="/app" element={<ProtectedLayout />}>
            <Route index element={<Home />} />
            <Route path="home" element={<Home />} />
            <Route path="generate-resume" element={<GenerateResume />} />
            <Route path="resume-preview" element={<ResumePreview />} />
          </Route>

          {/* Temporary public route for testing */}
          <Route path="/test-generate" element={<GenerateResume />} />
          
          {/* Redirect any unknown routes to landing page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

createRoot(document.getElementById("root")).render(<App />);