import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaUser, FaPhone } from "react-icons/fa";
import { toast } from "react-hot-toast";

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('[Register] handleSubmit called');
    console.log('[Register] Current formData:', formData);
    
    // Frontend validation to match backend constraints
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // Validate username length (3-20 chars)
    const username = formData.firstName || formData.email.split('@')[0];
    if (!username || username.trim().length < 3 || username.trim().length > 20) {
      toast.error("Username must be between 3 and 20 characters");
      return;
    }

    // Validate email format and length (max 50 chars)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (formData.email.length > 50) {
      toast.error("Email must be less than 50 characters");
      return;
    }

    // Validate password length (6-40 chars)
    if (!formData.password || formData.password.length < 6 || formData.password.length > 40) {
      toast.error("Password must be between 6 and 40 characters");
      return;
    }

    const { confirmPassword, ...userData } = formData;
    
    console.log('[Register] userData extracted:', userData);
    console.log('[Register] userData.firstName:', userData.firstName);
    console.log('[Register] userData.email:', userData.email);
    
    // Create registration data in the exact format backend expects
    const registrationData = {
      username: username.trim(), 
      email: userData.email.trim(),
      password: userData.password
    };
    
    // Only add optional fields if they have values
    if (userData.firstName && userData.firstName.trim()) {
      registrationData.firstName = userData.firstName.trim();
    }
    if (userData.lastName && userData.lastName.trim()) {
      registrationData.lastName = userData.lastName.trim();
    }
    if (userData.phone && userData.phone.trim()) {
      registrationData.phone = userData.phone.trim();
    }
    
    console.log('[Register] Form data:', formData);
    console.log('[Register] Registration data being sent:', JSON.stringify(registrationData, null, 2));
    
    try {
      const result = await register(registrationData);
      console.log('[Register] Registration result:', result);
      
      // Registration is successful if no error is thrown
      // Backend returns MessageResponse with success message
      toast.success('Registration successful! Welcome to our platform.');
      // Redirect to generate resume page after successful registration
      navigate("/app/generate-resume", { replace: true });
    } catch (error) {
      console.error('[Register] Registration error:', error);
      console.error('[Register] Error response:', error.response?.data);
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-cyan-400/30 via-purple-400/30 to-pink-400/30" onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}>
      {/* Ultra vibrant background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Super vibrant gradient orbs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-gradient-to-br from-cyan-400/25 via-blue-400/25 to-indigo-400/25 rounded-full blur-2xl animate-pulse" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.02}px, ${(mousePos.y - window.innerHeight / 2) * 0.02}px)` }}></div>
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-gradient-to-br from-pink-400/25 via-rose-400/25 to-red-400/25 rounded-full blur-2xl animate-pulse animation-delay-2000" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.015}px, ${(mousePos.y - window.innerHeight / 2) * 0.015}px)` }}></div>
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-gradient-to-br from-yellow-400/25 via-orange-400/25 to-amber-400/25 rounded-full blur-2xl animate-pulse animation-delay-1000" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.01}px, ${(mousePos.y - window.innerHeight / 2) * 0.01}px)` }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-44 h-44 bg-gradient-to-br from-green-400/25 via-emerald-400/25 to-teal-400/25 rounded-full blur-2xl animate-pulse animation-delay-1500" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.025}px, ${(mousePos.y - window.innerHeight / 2) * 0.025}px)` }}></div>
        
        {/* Vibrant wave patterns */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-cyan-400/20 via-blue-400/10 to-transparent opacity-60"></div>
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-pink-400/20 via-purple-400/10 to-transparent opacity-60"></div>
        
        {/* Vibrant grid pattern */}
        <div className="absolute inset-0 opacity-8">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.3) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        
        {/* Ultra vibrant floating particles */}
        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-gradient-to-br from-cyan-400/40 to-blue-400/40 rounded-full animate-ping" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.005}px, ${(mousePos.y - window.innerHeight / 2) * 0.005}px)` }}></div>
        <div className="absolute top-3/4 right-1/3 w-3 h-3 bg-gradient-to-br from-pink-400/40 to-rose-400/40 rounded-full animate-ping animation-delay-1000" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.007}px, ${(mousePos.y - window.innerHeight / 2) * 0.007}px)` }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-3.5 h-3.5 bg-gradient-to-br from-yellow-400/40 to-orange-400/40 rounded-full animate-ping animation-delay-2000" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.006}px, ${(mousePos.y - window.innerHeight / 2) * 0.006}px)` }}></div>
        <div className="absolute top-1/2 right-1/4 w-2.5 h-2.5 bg-gradient-to-br from-green-400/40 to-emerald-400/40 rounded-full animate-ping animation-delay-1500" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.004}px, ${(mousePos.y - window.innerHeight / 2) * 0.004}px)` }}></div>
        
        {/* Extra vibrant floating shapes */}
        <div className="absolute top-20 right-20 w-20 h-20 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-2xl rotate-45 animate-pulse animation-delay-500" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.03}px, ${(mousePos.y - window.innerHeight / 2) * 0.03}px)` }}></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full animate-pulse animation-delay-2500" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.035}px, ${(mousePos.y - window.innerHeight / 2) * 0.035}px)` }}></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full animate-pulse animation-delay-3000" style={{ transform: `translate(${(mousePos.x - window.innerWidth / 2) * 0.025}px, ${(mousePos.y - window.innerHeight / 2) * 0.025}px)` }}></div>
      </div>
      
      {/* Content - Light purple blurry card */}
      <div className="group w-full max-w-md bg-purple-200/50 backdrop-blur-lg rounded-2xl shadow-2xl p-8 space-y-8 relative z-10 border border-purple-300/50 hover:bg-gradient-to-br hover:from-purple-200/80 hover:to-indigo-200/80 hover:backdrop-blur-xl hover:shadow-3xl hover:border-purple-400/70 transition-all duration-500">
        <div>
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center hover:from-primary-focus hover:to-secondary-focus transition-all duration-300 hover:scale-110 shadow-lg group-hover:shadow-xl">
            <FaUser className="text-white text-3xl hover:text-white/90 transition-colors duration-300" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:from-primary-focus hover:to-secondary-focus transition-all duration-300 group-hover:from-purple-600 group-hover:to-indigo-600">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-primary/80 hover:text-primary transition-colors duration-300 font-medium group-hover:text-purple-700">
            Or{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:text-primary-focus transition-colors duration-300"
            >
              sign in to your existing account
            </Link>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="sr-only">
                  First Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="h-5 w-5 text-base-content opacity-40 hover:text-primary transition-colors duration-300" />
                  </div>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    className="input input-bordered w-full pl-10 hover:border-primary hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:bg-white group-hover:border-purple-400/50"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="lastName" className="sr-only">
                  Last Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="h-5 w-5 text-base-content opacity-40 hover:text-primary transition-colors duration-300" />
                  </div>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    className="input input-bordered w-full pl-10 hover:border-primary hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:bg-white group-hover:border-purple-400/50"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="h-5 w-5 text-base-content opacity-40 hover:text-primary transition-colors duration-300" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="input input-bordered w-full pl-10 hover:border-primary hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:bg-white group-hover:border-purple-400/50"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="sr-only">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaPhone className="h-5 w-5 text-base-content opacity-40 hover:text-primary transition-colors duration-300" />
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="input input-bordered w-full pl-10 hover:border-primary hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:bg-white group-hover:border-purple-400/50"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="h-5 w-5 text-base-content opacity-40 hover:text-primary transition-colors duration-300" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  className="input input-bordered w-full pl-10 pr-10 hover:border-primary hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:bg-white group-hover:border-purple-400/50"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    className="text-base-content opacity-40 hover:opacity-60 hover:text-primary transition-all duration-300"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FaEyeSlash className="h-5 w-5 hover:text-primary transition-colors duration-300" />
                    ) : (
                      <FaEye className="h-5 w-5 hover:text-primary transition-colors duration-300" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="sr-only">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="h-5 w-5 text-base-content opacity-40 hover:text-primary transition-colors duration-300" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  className="input input-bordered w-full pl-10 pr-10 hover:border-primary hover:bg-primary/5 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 group-hover:bg-white group-hover:border-purple-400/50"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    className="text-base-content opacity-40 hover:opacity-60 hover:text-primary transition-all duration-300"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <FaEyeSlash className="h-5 w-5 hover:text-primary transition-colors duration-300" />
                    ) : (
                      <FaEye className="h-5 w-5 hover:text-primary transition-colors duration-300" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="agree-terms"
              name="agree-terms"
              type="checkbox"
              required
              className="checkbox checkbox-primary checkbox-sm"
            />
            <label htmlFor="agree-terms" className="ml-2 text-sm text-base-content">
              I agree to the{" "}
              <a href="#" className="text-primary hover:text-primary-focus transition-colors duration-300">
                Terms and Conditions
              </a>{" "}
              and{" "}
              <a href="#" className="text-primary hover:text-primary-focus transition-colors duration-300">
                Privacy Policy
              </a>
            </label>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="btn bg-gradient-to-r from-primary to-secondary hover:from-primary-focus hover:to-secondary-focus text-white font-bold w-full hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-transparent hover:border-white/20"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
