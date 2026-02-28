import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaFilePdf, FaEdit } from "react-icons/fa";
import Resume from "../components/Resume";

const ResumePreview = () => {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [template, setTemplate] = useState("classic");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedData = localStorage.getItem("resumeData");
    const savedTemplate = localStorage.getItem("resumeTemplate") || "classic";

    if (savedData) {
      try {
        setData(JSON.parse(savedData));
      } catch (error) {
        console.error("Failed to parse saved data:", error);
      }
    }

    setTemplate(savedTemplate);
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem("resumeTemplate", template);
  }, [template]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900/30 to-gray-900">
        <div className="text-white">Loading resume preview...</div>
      </div>
    );
  }

  const handleEdit = () => {
    navigate("/app/generate-resume");
  };

  const handleGenerateAnother = () => {
    localStorage.removeItem("resumeData");
    localStorage.setItem('showSelectionOptions', 'true');
    navigate("/app/generate-resume");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/30 to-gray-900 p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-white hover:text-purple-300 transition-colors"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* Template Selector */}
        <div className="mb-6 flex flex-col items-center">
          <label className="text-white mb-2 font-semibold text-lg">Choose Template</label>
          <div className="flex gap-2 bg-gray-800/50 backdrop-blur-sm p-2 rounded-lg border border-gray-600/50">
            <button 
              onClick={() => setTemplate('classic')}
              className={`px-6 py-3 rounded-lg transition-all duration-200 font-medium ${template === 'classic' ? 'bg-purple-600 text-white shadow-lg scale-105' : 'bg-transparent text-white hover:bg-purple-500/20 hover:scale-105'}`}
            >
              Classic
            </button>
            <button 
              onClick={() => setTemplate('modern')}
              className={`px-6 py-3 rounded-lg transition-all duration-200 font-medium ${template === 'modern' ? 'bg-purple-600 text-white shadow-lg scale-105' : 'bg-transparent text-white hover:bg-purple-500/20 hover:scale-105'}`}
            >
              Modern
            </button>
            <button 
              onClick={() => setTemplate('compact')}
              className={`px-6 py-3 rounded-lg transition-all duration-200 font-medium ${template === 'compact' ? 'bg-purple-600 text-white shadow-lg scale-105' : 'bg-transparent text-white hover:bg-purple-500/20 hover:scale-105'}`}
            >
              Compact
            </button>
          </div>
        </div>

        {/* Resume Preview */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
          {data ? <Resume data={data} template={template} /> : (
            <div className="p-8 text-center text-gray-500">
              <p>Resume preview will appear here once data is available.</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={handleEdit}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 justify-center"
          >
            <FaEdit />
            Edit Resume
          </button>
          <button
            onClick={handleGenerateAnother}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Generate Another
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
