 import React, { useRef } from "react";
import { FaGithub, FaLinkedin, FaPhone, FaEnvelope } from "react-icons/fa";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const ResumeTemplateClassic = ({ data }) => {
  const resumeRef = useRef(null);

  const handleDownloadPdf = async () => {
    try {
      console.log("Starting PDF generation...");
      
      // Check if resumeRef exists
      if (!resumeRef.current) {
        throw new Error("Resume reference not found");
      }
      
      console.log("Resume ref dimensions:", {
        offsetWidth: resumeRef.current.offsetWidth,
        offsetHeight: resumeRef.current.offsetHeight,
        scrollWidth: resumeRef.current.scrollWidth,
        scrollHeight: resumeRef.current.scrollHeight,
        clientWidth: resumeRef.current.clientWidth,
        clientHeight: resumeRef.current.clientHeight
      });
      
      // Generate canvas using html2canvas with improved configuration
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: resumeRef.current.scrollWidth || resumeRef.current.offsetWidth || 794, // 794px = 210mm at 96dpi
        height: resumeRef.current.scrollHeight || resumeRef.current.offsetHeight || 1123, // 1123px = 297mm at 96dpi
        scrollX: 0,
        scrollY: 0,
        windowWidth: resumeRef.current.scrollWidth || 794,
        windowHeight: resumeRef.current.scrollHeight || 1123,
        foreignObjectRendering: true,
        removeContainer: true,
        onclone: (clonedDoc) => {
          // Ensure the cloned element has proper dimensions for print
          const clonedElement = clonedDoc.querySelector('[class*="resume"]') || clonedDoc.body.firstChild;
          if (clonedElement) {
            clonedElement.style.width = '210mm';
            clonedElement.style.maxWidth = '210mm';
            clonedElement.style.margin = '0';
            clonedElement.style.padding = '10mm';
            clonedElement.style.boxSizing = 'border-box';
            clonedElement.style.backgroundColor = '#ffffff';
            clonedElement.style.overflow = 'visible';
          }
        }
      });
      
      console.log("Canvas generated successfully:", {
        width: canvas.width,
        height: canvas.height,
        dataURL: canvas.toDataURL('image/jpeg', 0.1).substring(0, 50) + '...' // Sample of data URL
      });
      
      // Test if canvas has content by checking a sample pixel
      const ctx = canvas.getContext('2d');
      const imageData = ctx.getImageData(0, 0, 1, 1);
      console.log("Sample pixel data:", imageData.data);
      
      // Create PDF
      const pdf = new jsPDF("p", "mm", "a4");
      
      // Convert canvas to JPEG
      const imgData = canvas.toDataURL('image/jpeg', 0.9);
      console.log("Image data URL length:", imgData.length);
      
      // Calculate dimensions with robust validation
      const imgWidth = 190; // A4 width with margins
      const pageHeight = 297; // A4 height in mm
      
      // Ensure canvas dimensions are valid with fallbacks
      const canvasWidth = Math.max(canvas.width || 800, 100);
      const canvasHeight = Math.max(canvas.height || 1000, 100);
      
      console.log("Using canvas dimensions:", {
        originalWidth: canvas.width,
        originalHeight: canvas.height,
        usedWidth: canvasWidth,
        usedHeight: canvasHeight
      });
      
      // Calculate image height maintaining aspect ratio
      const imgHeight = (canvasHeight * imgWidth) / canvasWidth;
      
      // Validate calculated dimensions with strict bounds checking
      const finalImgWidth = Math.min(Math.max(imgWidth, 10), 200);
      const finalImgHeight = Math.min(Math.max(imgHeight, 10), 400);
      
      console.log("Final dimensions:", {
        finalImgWidth,
        finalImgHeight,
        pageHeight
      });
      
      // Additional validation to prevent invalid scale values
      if (finalImgWidth <= 0 || finalImgHeight <= 0 || !isFinite(finalImgWidth) || !isFinite(finalImgHeight)) {
        throw new Error(`Invalid image dimensions calculated: ${finalImgWidth}x${finalImgHeight}`);
      }
      
      let heightLeft = finalImgHeight;
      let position = 10;
      
      // Add image to PDF with validated dimensions
      try {
        pdf.addImage(imgData, 'JPEG', 10, position, finalImgWidth, finalImgHeight);
      } catch (addImageError) {
        console.error("Error adding image to PDF:", addImageError);
        // Fallback: try with standard dimensions
        const fallbackWidth = 190;
        const fallbackHeight = 267; // A4 height minus margins
        pdf.addImage(imgData, 'JPEG', 10, position, fallbackWidth, fallbackHeight);
      }
      heightLeft -= pageHeight;
      
      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - finalImgHeight;
        pdf.addPage();
        try {
          pdf.addImage(imgData, 'JPEG', 10, position, finalImgWidth, finalImgHeight);
        } catch (addImageError) {
          console.error("Error adding image to PDF:", addImageError);
          // Fallback: try with standard dimensions
          const fallbackWidth = 190;
          const fallbackHeight = 267; // A4 height minus margins
          pdf.addImage(imgData, 'JPEG', 10, position, fallbackWidth, fallbackHeight);
        }
        heightLeft -= pageHeight;
      }
      
      // Save PDF
      const fileName = `${data?.personalInformation?.fullName || "resume"}.pdf`;
      console.log("Saving PDF as:", fileName);
      pdf.save(fileName);
      
    } catch (error) {
      console.error("Error generating PDF:", error);
      console.error("Error details:", {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      alert(`Failed to generate PDF: ${error.message || 'Unknown error'}`);
    }
  };

  return (
    <>
      {/* Regular view - standard width */}
      <div ref={resumeRef} className="max-w-4xl mx-auto bg-white text-gray-900 p-8 shadow-2xl border border-gray-800 text-base leading-relaxed print:hidden resume-page">
        {/* Header left-aligned */}
        <div>
          <h1 className="text-4xl font-bold">{data.personalInformation.fullName}</h1>
          <div className="opacity-80 flex flex-wrap gap-4 mt-2">
            {data.personalInformation.email && (
              <span className="flex items-center"><FaEnvelope className="mr-1"/>{data.personalInformation.email}</span>
            )}
            {data.personalInformation.phoneNumber && (
              <span className="flex items-center"><FaPhone className="mr-1"/>{data.personalInformation.phoneNumber}</span>
            )}
            {data.personalInformation.gitHub && (
              <a href={data.personalInformation.gitHub} target="_blank" className="flex items-center"><FaGithub className="mr-1"/>GitHub</a>
            )}
            {data.personalInformation.linkedIn && (
              <a href={data.personalInformation.linkedIn} target="_blank" className="flex items-center"><FaLinkedin className="mr-1"/>LinkedIn</a>
            )}
          </div>
        </div>

        <hr className="my-3"/>

        {/* Summary */}
        <h2 className="text-2xl font-semibold">Summary</h2>
        <hr className="border-t border-gray-300 my-2"/>
        <p className="mt-1">
          {data.summary}
        </p>

        {/* Skills */}
        {data.skills?.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mt-5">Skills</h2>
            <hr className="border-t border-gray-300 my-2"/>
            <div className="flex flex-wrap gap-2 mt-1">
              {data.skills.map((s, i) => (
                <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-sm">{s.title} — {s.level}</span>
              ))}
            </div>
          </>
        )}

        {/* Experience */}
        {data.experience?.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mt-5">Experience</h2>
            <hr className="border-t border-gray-300 my-2"/>
            {data.experience.map((exp, i) => (
              <div key={i} className="mt-2">
                <div className="font-semibold">{exp.jobTitle}</div>
                <div className="opacity-80">{exp.company} • {exp.location} • {exp.duration}</div>
                <div className="mt-1">{exp.responsibility}</div>
              </div>
            ))}
          </>
        )}

        {/* Education */}
        {data.education?.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mt-5">Education</h2>
            <hr className="border-t border-gray-300 my-2"/>
            {data.education.map((ed, i) => (
              <div key={i} className="mt-2">
                <div className="font-semibold">{ed.degree}</div>
                <div className="opacity-80">{ed.university} • {ed.location} • {ed.graduationYear}</div>
              </div>
            ))}
          </>
        )}

        {/* Certifications */}
        {data.certifications?.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mt-5">Certifications</h2>
            <hr className="border-t border-gray-300 my-2"/>
            <ul className="list-disc ml-6">
              {data.certifications.map((c, i) => (
                <li key={i}>{c.title} — {c.issuingOrganization} ({c.year})</li>
              ))}
            </ul>
          </>
        )}

        {/* Projects */}
        {data.projects?.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mt-5">Academic Projects</h2>
            <hr className="border-t border-gray-300 my-2"/>
            {data.projects.map((p, i) => (
              <div key={i} className="mt-2">
                <div className="font-semibold">{p.title}</div>
                <div>{p.description}</div>
                {Array.isArray(p.technologiesUsed) && (
                  <div className="opacity-80">{p.technologiesUsed.join(', ')}</div>
                )}
              </div>
            ))}
          </>
        )}

        {/* Achievements */}
        {data.achievements?.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mt-5">Achievements</h2>
            <hr className="border-t border-gray-300 my-2"/>
            <ul className="list-disc ml-6">
              {data.achievements.map((a, i) => (
                <li key={i}>{a.title} — {a.year}</li>
              ))}
            </ul>
          </>
        )}

        {/* Languages & Interests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5">
          {data.languages?.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold">Languages</h2>
              <hr className="border-t border-gray-300 my-2"/>
              <ul className="list-disc ml-6">
                {data.languages.map((l, i) => (<li key={i}>{l.name}</li>))}
              </ul>
            </div>
          )}
          {data.interests?.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold">Interests</h2>
              <hr className="border-t border-gray-300 my-2"/>
              <ul className="list-disc ml-6">
                {data.interests.map((l, i) => (<li key={i}>{l.name}</li>))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Print view - wider width for better printing */}
      <div className="hidden print:block">
        <div ref={resumeRef} className="w-[210mm] bg-white text-gray-900 p-[15mm] text-base leading-relaxed border border-gray-800">
          {/* Header left-aligned */}
          <div>
            <h1 className="text-4xl font-bold">{data.personalInformation.fullName}</h1>
            <div className="opacity-80 flex flex-wrap gap-4 mt-2">
              {data.personalInformation.email && (
                <span className="flex items-center"><FaEnvelope className="mr-1"/>{data.personalInformation.email}</span>
              )}
              {data.personalInformation.phoneNumber && (
                <span className="flex items-center"><FaPhone className="mr-1"/>{data.personalInformation.phoneNumber}</span>
              )}
              {data.personalInformation.gitHub && (
                <a href={data.personalInformation.gitHub} target="_blank" className="flex items-center"><FaGithub className="mr-1"/>GitHub</a>
              )}
              {data.personalInformation.linkedIn && (
                <a href={data.personalInformation.linkedIn} target="_blank" className="flex items-center"><FaLinkedin className="mr-1"/>LinkedIn</a>
              )}
            </div>
          </div>

          <hr className="my-3"/>

          {/* Summary */}
          <h2 className="text-2xl font-semibold">Summary</h2>
          <hr className="border-t border-gray-300 my-2"/>
          <p className="mt-1">
            {data.summary}
          </p>

          {/* Skills three-column bullets for wider layout */}
          {(data.technicalSkills && data.technicalSkills.length > 0) || (data.softSkills && data.softSkills.length > 0) ? (
            <>
              <h2 className="text-2xl font-semibold mt-5">Skills</h2>
              <hr className="border-t border-gray-300 my-2"/>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-1">
                {data.technicalSkills && data.technicalSkills.length > 0 && (
                  <div>
                    <h3 className="text-lg font-medium mb-2">Technical Skills</h3>
                    <ul className="list-disc ml-6">
                      {data.technicalSkills.map((s, i) => (
                        <li key={i}>{s.title} — {s.level}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {data.softSkills && data.softSkills.length > 0 && (
                  <div>
                    <h3 className="text-lg font-medium mb-2">Soft Skills</h3>
                    <ul className="list-disc ml-6">
                      {data.softSkills.map((s, i) => (
                        <li key={i}>{s.title} — {s.level}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          ) : null}

          {/* Experience */}
          {data.experience?.length > 0 && (
            <>
              <h2 className="text-2xl font-semibold mt-5">Experience</h2>
              <hr className="border-t border-gray-300 my-2"/>
              {data.experience.map((exp, i) => (
                <div key={i} className="mt-2">
                  <div className="font-semibold">{exp.jobTitle}</div>
                  <div className="opacity-80">{exp.company} • {exp.location} • {exp.duration}</div>
                  <div className="mt-1">{exp.responsibility}</div>
                </div>
              ))}
            </>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <>
              <h2 className="text-2xl font-semibold mt-5">Education</h2>
              <hr className="border-t border-gray-300 my-2"/>
              {data.education.map((ed, i) => (
                <div key={i} className="mt-2">
                  <div className="font-semibold">{ed.degree}</div>
                  <div className="opacity-80">{ed.university} • {ed.location} • {ed.graduationYear}</div>
                </div>
              ))}
            </>
          )}

          {/* Certifications */}
          {data.certifications?.length > 0 && (
            <>
              <h2 className="text-2xl font-semibold mt-5">Certifications</h2>
              <hr className="border-t border-gray-300 my-2"/>
              <ul className="list-disc ml-6">
                {data.certifications.map((c, i) => (
                  <li key={i}>{c.title} — {c.issuingOrganization} ({c.year})</li>
                ))}
              </ul>
            </>
          )}

          {/* Projects */}
          {data.projects?.length > 0 && (
            <>
              <h2 className="text-2xl font-semibold mt-5">Academic Projects</h2>
              <hr className="border-t border-gray-300 my-2"/>
              {data.projects.map((p, i) => (
                <div key={i} className="mt-2">
                  <div className="font-semibold">{p.title}</div>
                  <div>{p.description}</div>
                  {Array.isArray(p.technologiesUsed) && (
                    <div className="opacity-80">{p.technologiesUsed.join(', ')}</div>
                  )}
                </div>
              ))}
            </>
          )}

          {/* Achievements */}
          {data.achievements?.length > 0 && (
            <>
              <h2 className="text-2xl font-semibold mt-5">Achievements</h2>
              <hr className="border-t border-gray-300 my-2"/>
              <ul className="list-disc ml-6">
                {data.achievements.map((a, i) => (
                  <li key={i}>{a.title} — {a.year}</li>
                ))}
              </ul>
            </>
          )}

          {/* Languages & Interests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-5">
            {data.languages?.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold">Languages</h2>
                <hr className="border-t border-gray-300 my-2"/>
                <ul className="list-disc ml-6">
                  {data.languages.map((l, i) => (<li key={i}>{l.name}</li>))}
                </ul>
              </div>
            )}
            {data.interests?.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold">Interests</h2>
                <hr className="border-t border-gray-300 my-2"/>
                <ul className="list-disc ml-6">
                  {data.interests.map((l, i) => (<li key={i}>{l.name}</li>))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 print:hidden">
        <button onClick={handleDownloadPdf} className="btn btn-primary">Print</button>
      </div>
    </>
  );
};

export default ResumeTemplateClassic;
