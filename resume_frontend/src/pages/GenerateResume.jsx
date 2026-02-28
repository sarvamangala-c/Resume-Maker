 import React, { useEffect, useState, useRef } from "react";

// Force complete recompile to clear cached compilation errors
// LandingPage.jsx handles the landing page, not this file
// There should be no showLandingPage function in this file

import { useForm, useFieldArray, Controller } from "react-hook-form";
import { FaPlus, FaTrash, FaBrain, FaMicrophone, FaStop, FaMagic, FaPaperPlane, FaEdit } from "react-icons/fa";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { axiosInstance, getUserResumeData, saveUserResumeData, generateResume } from "../api/ResumeService";
import Resume from "../components/Resume";

const SAMPLE_DATA = {
  personalInformation: {
    fullName: "Sarvamangala Doe",
    email: "sarvamangala.doe@example.com",
    phoneNumber: "+1-555-0123",
    location: "New York, NY",
    linkedin: "linkedin.com/in/sarvamangaladoe",
    gitHub: "github.com/sarvamangaladoe",
    portfolio: "sarvamangaladoe.dev",
  },
  summary:
    "I am a Java Developer with 5 years of experience in building scalable backend applications using Spring Boot and Microservices. Skilled in MySQL, PostgreSQL, MongoDB, AWS, and Docker.",
  skills: [
    { title: "Java", level: "Expert" },
    { title: "Spring Boot", level: "Advanced" },
    { title: "Microservices", level: "Advanced" },
    { title: "MySQL", level: "Intermediate" },
    { title: "PostgreSQL", level: "Intermediate" },
    { title: "MongoDB", level: "Intermediate" },
    { title: "AWS", level: "Intermediate" },
    { title: "Docker", level: "Intermediate" },
    { title: "Communication", level: "Advanced" },
    { title: "Leadership", level: "Intermediate" },
    { title: "Problem Solving", level: "Expert" },
    { title: "Team Work", level: "Advanced" },
  ],
  education: [
    {
      university: "University of Technology",
      location: "New York, NY",
      degree: "Bachelor of Computer Science",
      graduationYear: "2020",
    },
  ],
  projects: [
    {
      title: "Expense Management System",
      technologiesUsed: ["Spring Boot", "React.js", "MySQL", "Docker"],
      githubLink: "github.com/dummygithub/expense-manager",
      description:
        "Full-stack web application for tracking personal and business expenses",
    },
  ],
  achievements: [
    {
      year: "2023",
      title: "Employee of the Year",
      extraInformation:
        "Recognized for outstanding contributions to microservices architecture.",
    },
  ],
  languages: [{ name: "English" }, { name: "Spanish" }],
  experience: [
    {
      jobTitle: "Senior Software Developer",
      location: "New York, NY",
      responsibility:
        "Led development of microservices using Spring Boot and Docker. Mentored junior developers.",
      duration: "Jan 2022 - Present",
      company: "XYZ Solutions",
    },
    {
      jobTitle: "Software Engineer",
      location: "San Francisco, CA",
      responsibility:
        "Developed RESTful APIs using Spring Boot and MySQL. Collaborated on full-stack features.",
      duration: "Jun 2020 - Dec 2021",
      company: "ABC Tech",
    },
  ],
  certifications: [
    {
      year: "2023",
      title: "AWS Certified Solutions Architect",
      issuingOrganization: "Amazon Web Services",
    },
  ],
  interests: [
    { name: "Open Source Contributions" },
    { name: "Cloud Architecture" },
    { name: "System Design" },
  ],
};

const GenerateResume = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [showFormUI, setShowFormUI] = useState(false);
  const [showPromptInput, setShowPromptInput] = useState(false);
  const [showSelectionOptions, setShowSelectionOptions] = useState(false);
  const [showResumeUI, setShowResumeUI] = useState(false);
  const [template, setTemplate] = useState(() => localStorage.getItem("resumeTemplate") || "classic");
  const [showExpandedInput, setShowExpandedInput] = useState(false);
  const [skipAutoFill, setSkipAutoFill] = useState(false);
  const [fromTemplates, setFromTemplates] = useState(false);
  const [prevShowFormUI, setPrevShowFormUI] = useState(false);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [data, setData] = useState(SAMPLE_DATA);

  const fileInputRef = useRef(null);

  const { register, handleSubmit, control, setValue, reset, getValues, formState } = useForm({
    defaultValues: SAMPLE_DATA,
  });

  const emptyData = {
    personalInformation: {
      fullName: "",
      email: "",
      phoneNumber: "",
      location: "",
      linkedin: "",
      gitHub: "",
      portfolio: ""
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    achievements: [],
  languages: [],
  certifications: [],
  interests: []
  };

  const experienceFields = useFieldArray({ control, name: "experience" });
  const educationFields = useFieldArray({ control, name: "education" });
  const certificationsFields = useFieldArray({
    control,
    name: "certifications",
  });
  const projectsFields = useFieldArray({ control, name: "projects" });
  const languagesFields = useFieldArray({ control, name: "languages" });
  const interestsFields = useFieldArray({ control, name: "interests" });
  const skillsFields = useFieldArray({ control, name: "skills" });
  const achievementsFields = useFieldArray({ control, name: "achievements" });

  // Load data on mount - check localStorage, then user data; fallback to sample with reset
  useEffect(() => {
    if (skipAutoFill) return; // Skip if blank form requested

    const loadData = async () => {
      try {
        console.log("Loading data - isAuthenticated:", isAuthenticated, "user:", user);

        // Clear old flags for authenticated users
        if (isAuthenticated) {
          localStorage.removeItem('showPromptInput');
          localStorage.removeItem('showTemplateSelection');
        }

        // First try to load from localStorage
        const saved = localStorage.getItem("resumeData");

        if (saved) {
          const parsed = JSON.parse(saved);
          reset(parsed);
          setData(parsed);
          toast.success("Loaded saved resume data");
          return;
        }

        if (user && isAuthenticated) {
          // Try to load from server in background
          try {
            const userData = await getUserResumeData();

            if (userData && userData.data) {
              const resumeData = userData.data;
              reset(resumeData);
              setData(resumeData);
              toast.success("Loaded user resume data");
              return;
            }
          } catch (e) {
            console.error("Failed to load user resume data", e);
          }
        }

        // If no saved or user data, load sample data explicitly
        console.log("No saved or user data found, loading sample data");
        const cleaned = sanitizeData(SAMPLE_DATA);
        reset(cleaned);
        setData(cleaned);
        persistData(cleaned);
        toast("Loaded sample resume", { icon: "📄" });
      } catch (e) {
        console.error("Failed to load saved resume data", e);
        // Fallback to sample data
        const cleaned = sanitizeData(SAMPLE_DATA);
        reset(cleaned);
        setData(cleaned);
        persistData(cleaned);
        toast("Loaded sample resume", { icon: "📄" });
      }
    };

    loadData();
  }, [user, isAuthenticated, reset, skipAutoFill]);

  // After auth loading, show the appropriate UI based on auth status
  useEffect(() => {
    if (!authLoading) {
      // Check for flag to show selection options (prioritize this for Generate Another)
      const showSelectionFlag = localStorage.getItem('showSelectionOptions');
      if (showSelectionFlag === 'true') {
        setShowSelectionOptions(true);
        setShowFormUI(false);
        setShowPromptInput(false);
        localStorage.removeItem('showSelectionOptions');
        return;
      }

      // Check for flag to show prompt input after generate another (prioritize this)
      const showPromptFlag = localStorage.getItem('showPromptInput');
      if (showPromptFlag === 'true') {
        setShowPromptInput(true);
        setShowSelectionOptions(false);
        setShowFormUI(false);
        localStorage.removeItem('showPromptInput');
        return;
      }

      if (isAuthenticated) {
        setShowFormUI(true);
        setShowSelectionOptions(false);
      } else {
        setShowSelectionOptions(true);
        setShowFormUI(false);
      }
    }
  }, [authLoading, isAuthenticated]);

  // persist template selection
  useEffect(() => {
    try { localStorage.setItem("resumeTemplate", template); } catch (_) {}
  }, [template]);

  const handleTemplateSelect = (selectedTemplate) => {
    setTemplate(selectedTemplate);
    localStorage.setItem("resumeTemplate", selectedTemplate);
    setShowSelectionOptions(false);
    setShowFormUI(true);
  };

  // Persist data helper
  const persistData = (val) => {
    try {
      localStorage.setItem("resumeData", JSON.stringify(val));
    } catch (_) {}
  };

  // Remove optional empty fields before using/saving
  const sanitizeData = (val) => {
    const copy = JSON.parse(JSON.stringify(val || {}));
    // portfolio optional
    if (
      copy?.personalInformation &&
      (copy.personalInformation.portfolio === undefined ||
        String(copy.personalInformation.portfolio || "").trim() === "")
    ) {
      delete copy.personalInformation.portfolio;
    }
    // summary: clear if empty
    if (copy?.summary && String(copy.summary || "").trim() === "") {
      copy.summary = "";
    }
    // experience optional: drop empty rows
    if (Array.isArray(copy?.experience)) {
      copy.experience = copy.experience.filter((row) => {
        if (!row) return false;
        const values = [
          row.jobTitle,
          row.company,
          row.location,
          row.duration,
          row.responsibility,
        ]
          .map((x) => String(x || "").trim())
          .join("");
        return values.length > 0;
      });
    }
    // projects: parse technologiesUsed from string to array
    if (Array.isArray(copy?.projects)) {
      copy.projects = copy.projects.map((project) => {
        if (project.technologiesUsed && typeof project.technologiesUsed === 'string') {
          project.technologiesUsed = project.technologiesUsed.split(',').map(tech => tech.trim()).filter(tech => tech);
        }
        return project;
      });
    }
    return copy;
  };

  //handle form submit
const onSubmit = async (data) => {
  setLoading(true);
  try {
    const cleaned = sanitizeData(data);
    setData({ ...cleaned });
    persistData(cleaned);

    if (user) {
      await saveUserResumeData(cleaned);
    }

    navigate('/app/resume-preview');
  } finally {
    setLoading(false);
  }
};

  const handleGenerate = async () => {
    const trimmed = description.trim();

    // If no description provided, load sample data directly
    if (!trimmed) {
      const cleaned = sanitizeData(SAMPLE_DATA);
      reset(cleaned);
      setData(cleaned);
      persistData(cleaned);
      toast.success("Loaded sample resume");
      setShowFormUI(true);
      setShowPromptInput(false);
      setShowSelectionOptions(false);
      setShowResumeUI(false);
      setDescription("");
      return;
    }

    // If user pasted JSON, load it directly
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        const cleaned = sanitizeData(parsed);
        reset(cleaned);
        setData(cleaned);
        persistData(cleaned);
        toast.success("Loaded resume from JSON");
        setShowFormUI(true);
        setShowPromptInput(false);
        setShowSelectionOptions(false);
        setShowResumeUI(false);
        setDescription("");
        return;
      } catch (e) {
        toast.error("Invalid JSON. Please check and try again.");
        return;
      }
    }

    // Otherwise call server to generate
    try {
      setLoading(true);
      const responseData = await generateResume(trimmed);
      const parsedData = typeof responseData.data === 'string' ? JSON.parse(responseData.data) : responseData.data;
      const cleaned = sanitizeData(parsedData);
      reset(cleaned);
      setData(cleaned);
      persistData(cleaned);

      if (user) {
        saveUserResumeData(cleaned);
      }

      toast.success("Resume Generated Successfully!");
      setShowFormUI(true);
      setShowPromptInput(false);
      setShowSelectionOptions(false);
      setShowResumeUI(true);
    } catch (error) {
      toast.error("Failed to generate resume. Please try again or use sample data.");
    } finally {
      setLoading(false);
      setDescription("");
    }
  };

const renderInput = (name, label, type = "text") => {
  const error = formState.errors[name];
  const id = `input-${name.replace(/\./g, '-')}`;
  return (
    <div className="w-full mb-4">
      <label htmlFor={id} className="block text-white mb-1">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete="off"
        {...register(name)}
        placeholder={`Enter your ${label.toLowerCase()}...`}
        className={`w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border border-gray-600 rounded ${
          error ? 'border-red-500' : ''
        }`}
      />
      {error && <span className="text-red-400 text-sm mt-1">{error.message}</span>}
    </div>
  );
};

  const renderTextarea = (name, label, rows = 3) => {
    const error = formState.errors[name];
    const id = `textarea-${name.replace(/\./g, '-')}`;
    return (
      <div className="form-control w-full mb-4">
        <label htmlFor={id} className="label">
          <span className="label-text text-base-content text-white">{label}</span>
        </label>
        <textarea
          id={id}
          autoComplete="off"
          {...register(name)}
          className={`textarea textarea-bordered w-full bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 ${error ? 'border-red-500' : ''}`}
          rows={rows}
          placeholder={`Enter your ${label.toLowerCase()}...`}
        />
        {error && <span className="text-red-400 text-sm mt-1">{error.message}</span>}
      </div>
    );
  };



  const renderFieldArray = (fields, label, name, keys) => {
    return (
      <div className="form-control w-full mb-4">
        <h3 className="text-xl font-semibold text-white mb-4">{label}</h3>
        {fields.fields.map((field, index) => (
          <div key={field.id} className="mb-4">
            {keys.map((key) => {
              const isTextareaKey = key === 'responsibility' || key === 'description' || key === 'extraInformation' || key === 'summary' || key === 'technologiesUsed';
              return (
                <div key={key} className="mb-3">
                  {isTextareaKey ? renderTextarea(`${name}.${index}.${key}`, key, 3) : renderInput(`${name}.${index}.${key}`, key)}
                </div>
              );
            })}
            <button
              type="button"
              onClick={() => fields.remove(index)}
              className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
            >
              Remove {label}
            </button>
          </div>
        ))}
        {fields.fields.length === 0 && (
          <p className="text-gray-400 text-sm mb-2">No {label.toLowerCase()} added yet.</p>
        )}
        <button
          type="button"
          onClick={() =>
            fields.append(
              keys.reduce((acc, key) => ({ ...acc, [key]: "" }), {})
            )
          }
          className="mt-2 px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Add {label}
        </button>
      </div>
    );
  };

  // Ensure sample data is loaded when form UI is shown and no data is present
  useEffect(() => {
    if (showFormUI && !skipAutoFill) {
      const currentData = getValues();
      const isEmpty = !currentData || Object.keys(currentData).length === 0 || 
        (currentData.personalInformation && Object.values(currentData.personalInformation).every(val => !val || val === ''));
      if (isEmpty) {
        const cleaned = sanitizeData(SAMPLE_DATA);
        reset(cleaned);
        setData(cleaned);
        persistData(cleaned);
        toast("Loaded sample resume", { icon: "📄" });
      }
    }
  }, [showFormUI, skipAutoFill, getValues, reset]);

  function ShowSelectionOptions({ fileInputRef }) {
    const handleUseForm = () => {
      const cleaned = sanitizeData(SAMPLE_DATA);
      reset(cleaned);
      setData(cleaned);
      persistData(cleaned);
      setShowSelectionOptions(false);
      setShowFormUI(true);
      toast.success("Loaded sample resume data");
    };

    const handleUpload = () => {
      fileInputRef.current?.click();
    };

    const handleFileUpload = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = event.target.result;
          let parsedData;

          // Try to parse as JSON
          if (typeof content === 'string') {
            parsedData = JSON.parse(content);
          } else {
            // If binary (e.g., PDF), show error
            toast.error("Only JSON files are supported for resume data upload. For PDFs, please use manual entry or AI generation.");
            return;
          }

          const cleaned = sanitizeData(parsedData);
          reset(cleaned);
          setData(cleaned);
          persistData(cleaned);
          setShowSelectionOptions(false);
          setShowFormUI(true);
          toast.success("Resume data uploaded successfully!");
        } catch (error) {
          console.error("Failed to parse uploaded file:", error);
          toast.error("Invalid file format. Please upload a valid JSON resume file.");
        }
      };

      reader.onerror = () => {
        toast.error("Error reading file. Please try again.");
      };

      reader.readAsText(file);
      e.target.value = ''; // Reset input for next upload
    };

    const handleBlank = () => {
      setSkipAutoFill(true);
      reset(emptyData);
      setData(emptyData);
      persistData(emptyData);
      setShowSelectionOptions(false);
      setShowFormUI(true);
      toast.success("Blank resume ready");
    };

    return (
      <div className="text-center p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Choose How to Create Your Resume</h1>
          <p className="text-gray-300 text-lg">Select an option to get started</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Use Form */}
          <div
            className="p-6 bg-blue-600/20 backdrop-blur-sm rounded-lg border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
            onClick={handleUseForm}
          >
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-white mb-2">Use Form</h3>
            <p className="text-blue-200">Fill the form</p>
          </div>

          {/* Upload */}
          <div
            className="p-6 bg-purple-600/20 backdrop-blur-sm rounded-lg border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20"
            onClick={handleUpload}
          >
            <div className="text-4xl mb-4">📁</div>
            <h3 className="text-xl font-semibold text-white mb-2">Upload</h3>
            <p className="text-purple-200">Upload JSON resume</p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileUpload}
            className="hidden"
          />

          {/* Blank */}
          <div
            className="p-6 bg-green-600/20 backdrop-blur-sm rounded-lg border border-green-500/30 hover:border-green-400/50 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-green-500/20"
            onClick={handleBlank}
          >
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-white mb-2">Blank</h3>
            <p className="text-green-200">Start from scratch</p>
          </div>
        </div>
      </div>
    );
  }

  function showFormFunction() {
    return (
      <div className="w-full p-6">
        <h1 className="text-3xl font-bold mb-6 text-white">Resume Form</h1>
        <div>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-6 space-y-6 bg-white/5 rounded-lg text-white"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Controller
                name="personalInformation.fullName"
                control={control}
                rules={{ required: "Full name is required" }}
                render={({ field, fieldState }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">Full Name</label>
                    <input
                      type="text"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your full name"
                      className={`w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border ${fieldState.error ? 'border-red-500' : 'border-gray-600'} rounded`}
                    />
                    {fieldState.error && <span className="text-red-400 text-sm mt-1">{fieldState.error.message}</span>}
                  </div>
                )}
              />
              <Controller
                name="personalInformation.email"
                control={control}
                rules={{ required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" } }}
                render={({ field, fieldState }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">Email</label>
                    <input
                      type="email"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your email address"
                      className={`w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border ${fieldState.error ? 'border-red-500' : 'border-gray-600'} rounded`}
                    />
                    {fieldState.error && <span className="text-red-400 text-sm mt-1">{fieldState.error.message}</span>}
                  </div>
                )}
              />
              <Controller
                name="personalInformation.phoneNumber"
                control={control}
                rules={{ required: "Phone number is required" }}
                render={({ field, fieldState }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">Phone Number</label>
                    <input
                      type="tel"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your phone number"
                      className={`w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border ${fieldState.error ? 'border-red-500' : 'border-gray-600'} rounded`}
                    />
                    {fieldState.error && <span className="text-red-400 text-sm mt-1">{fieldState.error.message}</span>}
                  </div>
                )}
              />
              <Controller
                name="personalInformation.location"
                control={control}
                rules={{ required: "Location is required" }}
                render={({ field, fieldState }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">Location</label>
                    <input
                      type="text"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your location (City, State)"
                      className={`w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border ${fieldState.error ? 'border-red-500' : 'border-gray-600'} rounded`}
                    />
                    {fieldState.error && <span className="text-red-400 text-sm mt-1">{fieldState.error.message}</span>}
                  </div>
                )}
              />
              <Controller
                name="personalInformation.linkedin"
                control={control}
                render={({ field }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">LinkedIn</label>
                    <input
                      type="url"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your LinkedIn URL (optional)"
                      className="w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border border-gray-600 rounded"
                    />
                  </div>
                )}
              />
              <Controller
                name="personalInformation.gitHub"
                control={control}
                render={({ field }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">GitHub</label>
                    <input
                      type="url"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your GitHub URL (optional)"
                      className="w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border border-gray-600 rounded"
                    />
                  </div>
                )}
              />
              <Controller
                name="personalInformation.portfolio"
                control={control}
                render={({ field }) => (
                  <div className="w-full mb-4">
                    <label className="block text-white mb-1">Portfolio</label>
                    <input
                      type="url"
                      autoComplete="off"
                      {...field}
                      placeholder="Enter your portfolio URL (optional)"
                      className="w-full p-2 bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text border border-gray-600 rounded"
                    />
                  </div>
                )}
              />
            </div>

            <h3 className="text-xl font-semibold text-white mb-2">Summary</h3>
            <textarea
              {...register("summary", { required: "Summary is required" })}
              autoComplete="off"
              className={`textarea w-full bg-white/10 text-gray-100 focus:text-white placeholder-gray-400 cursor-text ${formState.errors.summary ? 'border-red-500' : ''}`}
              rows={4}
              placeholder="Write your professional summary..."
            />
            {formState.errors.summary && <span className="text-red-400 text-sm mt-1">{formState.errors.summary.message}</span>}

            {renderFieldArray(skillsFields, "Skills", "skills", [
              "title",
              "level",
            ])}
            {renderFieldArray(experienceFields, "Experience", "experience", [
              "jobTitle",
              "company",
              "location",
              "duration",
              "responsibility",
            ])}
            {renderFieldArray(educationFields, "Education", "education", [
              "degree",
              "university",
              "location",
              "graduationYear",
            ])}
            {renderFieldArray(
              certificationsFields,
              "Certifications",
              "certifications",
              ["title", "issuingOrganization", "year"]
            )}
            {renderFieldArray(achievementsFields, "Achievements", "achievements", [
              "year",
              "title",
              "extraInformation",
            ])}
            {renderFieldArray(projectsFields, "Projects", "projects", [
              "title",
              "description",
              "technologiesUsed",
              "githubLink",
            ])}

            <div className="flex gap-3 mt-16">
              <div className="flex-1">
                {renderFieldArray(languagesFields, "Languages", "languages", [
                  "name",
                ])}
              </div>
              <div className="flex-1">
                {renderFieldArray(interestsFields, "Interests", "interests", [
                  "name",
                ])}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full bg-purple-600 text-white py-3 px-6 rounded disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  function ShowInputField() {
    return (
      <div className="text-center">
        <div className="mb-8">
          <div className="inline-block p-4 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full mb-4">
            <FaBrain className="text-4xl text-purple-400" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            AI Resume Generator
          </h1>
          <p className="text-gray-300 text-lg">Create professional resumes with AI assistance</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              autoComplete="off"
              className="textarea textarea-bordered w-full p-4 bg-white/10 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:shadow-lg focus:shadow-purple-500/20 transition-all duration-300 resize-none"
              rows={6}
              placeholder="Describe your experience, skills, and the type of resume you want to create... e.g., 'Software engineer with 5 years in Java, seeking senior role in fintech' or 'Marketing professional experienced in digital campaigns, looking for growth opportunities'"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <FaMagic />
                    Generate Resume
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setShowPromptInput(false);
                  setShowFormUI(true);
                  setShowSelectionOptions(false);
                  setShowResumeUI(false);
                }}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 hover:scale-105 hover:shadow-lg hover:shadow-gray-500/20 transition-all duration-300 shadow-md"
              >
                Cancel
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <button
              onClick={() => {
                const cleaned = sanitizeData(SAMPLE_DATA);
                reset(cleaned);
                setData(cleaned);
                persistData(cleaned);
                setShowPromptInput(false);
                setShowFormUI(true);
                setShowSelectionOptions(false);
                toast.success("Template loaded successfully");
              }}
              className="p-4 bg-blue-600/20 hover:bg-blue-600/30 hover:scale-105 text-blue-300 rounded-lg transition-all duration-300 shadow-md hover:shadow-blue-500/20"
            >
              <div className="text-2xl mb-2">📝</div>
              <h3 className="font-semibold">Use Template</h3>
              <p className="text-sm">Start with sample data</p>
            </button>
            <button
              onClick={() => {
                setSkipAutoFill(true);
                reset(emptyData);
                setData(emptyData);
                persistData(emptyData);
                setShowPromptInput(false);
                setShowFormUI(true);
                setShowSelectionOptions(false);
                setShowResumeUI(false);

                // Prevent any auto-fill from happening
                setHasMounted(true);
                toast.success("Blank form ready");
              }}
              className="p-4 bg-green-600/20 hover:bg-green-600/30 hover:scale-105 text-green-300 rounded-lg transition-all duration-300 shadow-md hover:shadow-green-500/20"
            >
              <div className="text-2xl mb-2">📄</div>
              <h3 className="font-semibold">Blank</h3>
              <p className="text-sm">Start from scratch</p>
            </button>
            <button
              onClick={() => {
                setShowPromptInput(false);
                setShowFormUI(true);
                setShowSelectionOptions(false);
                setShowResumeUI(false);
                const sanitized = sanitizeData(data);
                reset(sanitized);
              }}
              className="p-4 bg-yellow-600/20 hover:bg-yellow-600/30 hover:scale-105 text-yellow-300 rounded-lg transition-all duration-300 shadow-md hover:shadow-yellow-500/20"
            >
              <div className="text-2xl mb-2">✏️</div>
              <h3 className="font-semibold">Edit Manually</h3>
              <p className="text-sm">Edit current resume data</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  function showResume() {
    return (
      <div className="w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-white">Resume Preview</h2>
          <div className="w-48">
            <label className="block text-white mb-1 text-sm">Template</label>
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="w-full p-2 bg-white/10 text-gray-100 focus:text-white border border-gray-600 rounded"
            >
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
              <option value="compact">Compact</option>
            </select>
          </div>
        </div>
        <Resume data={data} template={template} />
        <div className="flex justify-center mt-4 gap-4">
          <button
            onClick={() => setShowResumeUI(false)}
            className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
          >
            Edit Resume
          </button>
          <button
            onClick={() => navigate('/app/resume-preview')}
            className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Go to Preview
          </button>
        </div>
      </div>
    );
  }






  return (
    <div className="min-h-screen flex items-center justify-center p-0 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/30 to-gray-900" style={{
      backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Cpath d="m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z" /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
      backgroundSize: '60px 60px'
    }}>
        {/* Simplified background without animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Central glowing AI core with radial gradient */}
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-purple-600/20 via-indigo-500/20 to-cyan-500/20 rounded-full blur-2xl" style={{ transform: 'translate(-50%, -50%)' }}></div>
          
          {/* Static neural network-inspired orbs */}
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-purple-600/25 via-indigo-500/25 to-cyan-500/25 rounded-full blur-lg" style={{ boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)' }}></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-pink-500/25 via-rose-500/25 to-purple-600/25 rounded-full blur-lg" style={{ boxShadow: '0 0 25px rgba(236, 72, 153, 0.3)' }}></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-indigo-500/20 rounded-full blur-lg" style={{ boxShadow: '0 0 15px rgba(34, 211, 238, 0.3)' }}></div>
          <div className="absolute bottom-1/3 left-1/3 w-28 h-28 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-full blur-lg" style={{ boxShadow: '0 0 18px rgba(16, 185, 129, 0.3)' }}></div>
          
          {/* Static connecting lines */}
          <div className="absolute top-1/3 left-1/3 w-0.5 h-32 bg-gradient-to-b from-purple-400/30 to-transparent opacity-40" style={{ rotate: '45deg' }}></div>
          <div className="absolute bottom-1/3 right-1/3 w-0.5 h-24 bg-gradient-to-t from-pink-400/30 to-transparent opacity-40" style={{ rotate: '-30deg' }}></div>
          
          {/* Attractive wave patterns with glow */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-purple-600/20 via-slate-800/15 to-transparent opacity-60" style={{ filter: 'blur(1px)' }}></div>
          <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-cyan-500/20 via-purple-900/15 to-transparent opacity-60" style={{ filter: 'blur(1px)' }}></div>
          
          {/* Creative grid with subtle glow lines */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.15) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>
        </div>
      
      {/* Main content card */}
      <div className="w-full h-full bg-white/10 backdrop-blur-xl rounded-none shadow-2xl p-0 relative z-10 overflow-y-auto">
        {/* Glass morphism effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-none"></div>
        
        {/* Content */}
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                AI Resume Generator
              </h1>
              <p className="text-gray-300 text-lg">Create professional resumes with AI assistance</p>
            </div>
          
          <div className="min-h-[600px]">
            {showFormUI && showFormFunction()}
            {showPromptInput && ShowInputField()}
            {showSelectionOptions && <ShowSelectionOptions fileInputRef={fileInputRef} />}
            {showResumeUI && showResume()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenerateResume;