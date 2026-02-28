import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  console.log('🏠 Home component is being loaded!');
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to generate-resume page when Home is accessed
    navigate('/app/generate-resume');
  }, [navigate]);
  
  return <div className="flex items-center justify-center min-h-screen">
    <div className="text-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
      <p className="mt-4 text-lg">Redirecting to resume generator...</p>
    </div>
  </div>;
}

export default Home;