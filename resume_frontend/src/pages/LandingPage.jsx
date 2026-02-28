import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { FaRocket, FaFileAlt, FaBriefcase, FaStar, FaArrowRight, FaCheck, FaMagic, FaBolt, FaHeart, FaUserTie, FaLaptopCode, FaChartLine } from "react-icons/fa";

const LandingPage = () => {
  console.log('🏠 LandingPage component is being loaded!');
  const [mounted, setMounted] = useState(false);
  const statsRef = useRef(null);
  const featuresRef = useRef(null);
  const howItWorksRef = useRef(null);
  const finalCTARef = useRef(null);
  const [visibleSections, setVisibleSections] = useState({
    stats: false,
    features: false,
    howItWorks: false,
    finalCTA: false
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.dataset.section;
          setVisibleSections(prev => ({
            ...prev,
            [sectionId]: true
          }));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all sections
    const sections = [
      { ref: statsRef, id: 'stats' },
      { ref: featuresRef, id: 'features' },
      { ref: howItWorksRef, id: 'howItWorks' },
      { ref: finalCTARef, id: 'finalCTA' }
    ];

    sections.forEach(({ ref, id }) => {
      if (ref.current) {
        ref.current.dataset.section = id;
        observer.observe(ref.current);
      }
    });

    return () => {
      sections.forEach(({ ref }) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  // Streamlined features - focused on remote work appeal
  const features = [
    {
      icon: <FaMagic className="text-2xl" />,
      title: "AI Magic",
      description: "Smart suggestions that make your resume stand out",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaLaptopCode className="text-2xl" />,
      title: "Remote Ready",
      description: "Optimized for remote and hybrid job opportunities",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaBolt className="text-2xl" />,
      title: "Lightning Fast",
      description: "Create professional resumes in under 5 minutes",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <FaUserTie className="text-2xl" />,
      title: "ATS Friendly",
      description: "Designed to pass automated screening systems",
      color: "from-green-500 to-teal-500"
    }
  ];

  // Social proof - minimal but impactful
  const stats = [
    { number: "50K+", label: "Happy Users", icon: <FaStar /> },
    { number: "4.9/5", label: "Rating", icon: <FaHeart /> },
    { number: "2min", label: "Avg. Time", icon: <FaBolt /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-purple-900">
      {/* Creative Animated Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Animated Gradient Blobs */}
        <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-purple-400 via-pink-400 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow"></div>
        <div className="absolute top-1/3 right-20 w-72 h-72 bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-float-medium animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/4 w-56 h-56 bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-fast animation-delay-4000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gradient-to-br from-green-400 via-emerald-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-float-slow animation-delay-6000"></div>
        
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #8b5cf6 2px, transparent 2px),
                             radial-gradient(circle at 75% 75%, #ec4899 2px, transparent 2px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 right-10 w-8 h-8 border-2 border-purple-300 rotate-45 animate-spin-slow opacity-60"></div>
        <div className="absolute bottom-40 left-20 w-6 h-6 border-2 border-blue-300 rounded-full animate-ping-slow opacity-40"></div>
        <div className="absolute top-1/2 left-10 w-10 h-10 bg-gradient-to-r from-pink-300 to-purple-300 transform rotate-12 animate-float-diagonal opacity-30"></div>
        <div className="absolute bottom-20 right-1/3 w-12 h-12 border border-cyan-300 rounded-lg animate-rotate-3d opacity-50"></div>
        
        {/* Additional Small Accents */}
        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-yellow-300 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/2 w-3 h-3 bg-pink-300 rounded-full animate-pulse animation-delay-1000 opacity-70"></div>
        <div className="absolute top-3/4 left-1/3 w-5 h-5 bg-blue-300 rounded-full animate-pulse animation-delay-2000 opacity-50"></div>
      </div>

      {/* Enhanced Custom CSS for animations */}
      <style>
        {`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            25% { transform: translateY(-20px) rotate(90deg); }
            50% { transform: translateY(-10px) rotate(180deg); }
            75% { transform: translateY(-30px) rotate(270deg); }
          }
          
          @keyframes float-medium {
            0%, 100% { transform: translateY(0px) translateX(0px) scale(1); }
            33% { transform: translateY(-25px) translateX(15px) scale(1.1); }
            66% { transform: translateY(-15px) translateX(-10px) scale(0.9); }
          }
          
          @keyframes float-fast {
            0%, 100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
            20% { transform: translateY(-30px) translateX(20px) rotate(72deg); }
            40% { transform: translateY(-20px) translateX(-15px) rotate(144deg); }
            60% { transform: translateY(-35px) translateX(10px) rotate(216deg); }
            80% { transform: translateY(-25px) translateX(-20px) rotate(288deg); }
          }
          
          @keyframes float-diagonal {
            0%, 100% { transform: translate(0px, 0px) rotate(12deg); }
            25% { transform: translate(30px, -20px) rotate(102deg); }
            50% { transform: translate(-20px, -40px) rotate(192deg); }
            75% { transform: translate(-40px, -10px) rotate(282deg); }
          }
          
          @keyframes spin-slow {
            0% { transform: rotate(45deg); }
            100% { transform: rotate(405deg); }
          }
          
          @keyframes ping-slow {
            0%, 100% { transform: scale(1); opacity: 0.4; }
            50% { transform: scale(1.5); opacity: 0.1; }
          }
          
          @keyframes rotate-3d {
            0% { transform: rotateX(0deg) rotateY(0deg); }
            25% { transform: rotateX(90deg) rotateY(90deg); }
            50% { transform: rotateX(180deg) rotateY(180deg); }
            75% { transform: rotateX(270deg) rotateY(270deg); }
            100% { transform: rotateX(360deg) rotateY(360deg); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 0.6; }
            50% { transform: scale(1.2); opacity: 0.3; }
          }
          
          .animate-float-slow {
            animation: float-slow 15s ease-in-out infinite;
          }
          
          .animate-float-medium {
            animation: float-medium 12s ease-in-out infinite;
          }
          
          .animate-float-fast {
            animation: float-fast 8s ease-in-out infinite;
          }
          
          .animate-float-diagonal {
            animation: float-diagonal 20s ease-in-out infinite;
          }
          
          .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
          }
          
          .animate-ping-slow {
            animation: ping-slow 4s ease-in-out infinite;
          }
          
          .animate-rotate-3d {
            animation: rotate-3d 10s linear infinite;
          }
          
          .animate-pulse {
            animation: pulse 3s ease-in-out infinite;
          }
          
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          
          .animation-delay-4000 {
            animation-delay: 4s;
          }
          
          .animation-delay-6000 {
            animation-delay: 6s;
          }
          
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          
          .animate-fade-in {
            animation: fade-in 1s ease-in-out;
          }
          
          @keyframes fade-in {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
        `}
      </style>

      {/* Clean Navigation */}
      <nav className="relative z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center transform hover:rotate-12 transition-transform">
                <FaFileAlt className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                ResumeMaker
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm">
                Features
              </a>
              <a href="#how-it-works" className="text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm">
                How it Works
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <Link to="/login" className="text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-sm">
                Sign In
              </Link>
              <Link to="/register" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-sm font-medium">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Clean and Impactful */}
      <section className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className={`transform transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-full text-purple-700 dark:text-purple-300 mb-8 border border-purple-200 dark:border-purple-800">
              <FaStar className="mr-2" />
              <span className="text-sm font-medium">AI-Powered • Remote-First • 2025</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
                Your Dream Job
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Create a stunning resume that gets you noticed. Perfect for remote work, tech roles, and modern careers.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link to="/register" className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
                Create Your Resume
                <FaArrowRight className="ml-2" />
              </Link>
              <Link to="/app/generate-resume" className="group bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200">
                Explore
                <FaArrowRight className="ml-2" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center space-x-2">
                <FaCheck className="text-green-500" />
                <span>Free to start</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCheck className="text-green-500" />
                <span>No credit card</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCheck className="text-green-500" />
                <span>Remote-ready templates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats - Minimal */}
      <section ref={statsRef} className={`relative z-10 py-16 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm ${visibleSections.stats ? 'animate-fade-in' : 'opacity-0'}`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">
                  {stat.number}
                </div>
                <div className="text-slate-600 dark:text-slate-300 text-sm flex items-center justify-center space-x-1">
                  {stat.icon}
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Clean and Creative */}
      <section ref={featuresRef} id="features" className={`relative z-10 py-20 ${visibleSections.features ? 'animate-fade-in' : 'opacity-0'}`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-purple-900 dark:from-white dark:to-purple-200 bg-clip-text text-transparent">
              Everything You Need
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-light">
              Powerful features designed for the modern job seeker
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="group relative">
                <div className="relative bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 dark:border-slate-700">
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 text-white`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-slate-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works - Simple Steps */}
      <section ref={howItWorksRef} id="how-it-works" className={`relative z-10 py-20 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-900 ${visibleSections.howItWorks ? 'animate-fade-in' : 'opacity-0'}`}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-purple-900 dark:from-white dark:to-purple-200 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-light">
              Get your professional resume in three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Tell Us About You</h3>
              <p className="text-slate-600 dark:text-slate-300">Share your experience, skills, and goals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">AI Works Its Magic</h3>
              <p className="text-slate-600 dark:text-slate-300">Our AI optimizes your content for impact</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Download & Apply</h3>
              <p className="text-slate-600 dark:text-slate-300">Get your resume and start applying</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section ref={finalCTARef} className={`relative z-10 py-20 ${visibleSections.finalCTA ? 'animate-fade-in' : 'opacity-0'}`}>
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Land Your Dream Job?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Join thousands who've transformed their careers with ResumeAI
            </p>
            <Link to="/register" className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-200 inline-flex items-center">
              Get Started Free
              <FaRocket className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;