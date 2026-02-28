import React, { useRef } from "react";
import { FaGithub, FaLinkedin, FaPhone, FaEnvelope } from "react-icons/fa";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const ResumeTemplateCompact = ({ data }) => {
  const ref = useRef(null);
  const printRef = useRef(null);

  const download = async () => {
    try {
      console.log("Starting PDF generation for Compact template...");
      
      // Create a temporary container for PDF generation
      const tempContainer = document.createElement('div');
      tempContainer.style.position = 'absolute';
      tempContainer.style.left = '-9999px';
      tempContainer.style.top = '0';
      tempContainer.style.width = '190mm'; // 210mm - 20mm margins (10mm each side)
      tempContainer.style.maxWidth = '190mm';
      tempContainer.style.minHeight = '277mm'; // 297mm - 20mm margins (10mm top/bottom)
      tempContainer.style.backgroundColor = '#ffffff';
      tempContainer.style.padding = '10mm';
      tempContainer.style.margin = '0';
      tempContainer.style.boxSizing = 'border-box';
      tempContainer.style.fontFamily = 'Arial, sans-serif';
      tempContainer.style.fontSize = '7px'; // Reduced for more content
      tempContainer.style.lineHeight = '1.1'; // Reduced line height for compactness
      tempContainer.style.overflow = 'hidden'; // Prevent overflow
      tempContainer.style.wordWrap = 'break-word'; // Prevent text overflow
      
      // Clone the print layout content
      const printLayout = document.querySelector('.print\\:block > div') || document.querySelector('.hidden.print\\:block > div') || document.querySelector('[class*="print:block"] > div');
      if (printLayout) {
        const clonedContent = printLayout.cloneNode(true);
        tempContainer.appendChild(clonedContent);
      } else {
        // Try to find the main resume container
        const mainContainer = document.querySelector('.max-w-4xl.p-4') || document.querySelector('.max-w-4xl') || ref.current;
        if (mainContainer) {
          const clonedContent = mainContainer.cloneNode(true);
          tempContainer.appendChild(clonedContent);
        } else {
          // Fallback: create content from data
          tempContainer.innerHTML = `
            <div style="border-bottom: 1px solid #ccc; padding-bottom: 6px; margin-bottom: 8px;">
              <div style="text-align: center;">
                <h1 style="font-size: 14px; font-weight: bold; margin: 0; color: #1f2937;">${data.personalInformation?.fullName || ''}</h1>
                <p style="font-size: 8px; opacity: 0.8; margin: 2px 0; color: #6b7280;">${data.personalInformation?.location || ''}</p>
                <div style="display: flex; justify-content: center; gap: 6px; flex-wrap: wrap;">
                  ${data.personalInformation?.email ? `<span style="font-size: 7px; color: #374151;">${data.personalInformation.email}</span>` : ''}
                  ${data.personalInformation?.phoneNumber ? `<span style="font-size: 7px; color: #374151;">${data.personalInformation.phoneNumber}</span>` : ''}
                  ${data.personalInformation?.linkedIn ? `<span style="font-size: 7px; color: #374151;">LinkedIn</span>` : ''}
                  ${data.personalInformation?.gitHub ? `<span style="font-size: 7px; color: #374151;">GitHub</span>` : ''}
                </div>
              </div>
            </div>
            
            <div style="margin-bottom: 12px;">
              ${data.summary ? `
                <div style="border: 1px solid #ddd; border-radius: 4px; padding: 8px; margin-bottom: 8px;">
                  <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 4px;">
                    <div style="width: 4px; height: 12px; background: #666; border-radius: 2px;"></div>
                    <h2 style="font-size: 10px; font-weight: bold; margin: 0;">About Me</h2>
                  </div>
                  <p style="font-size: 8px; color: #333; margin: 0; line-height: 1.1;">${data.summary}</p>
                </div>
              ` : ''}
              
              ${data.skills && data.skills.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 4px; padding: 8px; margin-bottom: 8px;">
                  <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 6px;">
                    <div style="width: 4px; height: 12px; background: #9333ea; border-radius: 2px;"></div>
                    <h2 style="font-size: 10px; font-weight: bold; margin: 0; color: #1f2937;">Skills</h2>
                  </div>
                  <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2px;">
                    ${data.skills.map(skill => `
                      <div style="background: #f3e8ff; border: 1px solid #e9d5ff; border-radius: 3px; padding: 3px; text-align: center; min-height: 20px; display: flex; flex-direction: column; justify-content: center;">
                        <div style="font-weight: bold; font-size: 6px; color: #6b21a8; line-height: 1.1;">${skill.title}</div>
                        <div style="font-size: 5px; color: #9333ea; margin-top: 1px; line-height: 1;">${skill.level}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              
              ${data.experience && data.experience.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 3px; padding: 6px; margin-bottom: 6px;">
                  <div style="display: flex; align-items: center; gap: 3px; margin-bottom: 4px;">
                    <div style="width: 3px; height: 10px; background: #9333ea; border-radius: 1px;"></div>
                    <h2 style="font-size: 9px; font-weight: bold; margin: 0; color: #1f2937;">Experience</h2>
                  </div>
                  <div style="margin-bottom: 3px;">
                    ${data.experience.map(exp => `
                      <div style="border-left: 2px solid #e9d5ff; padding-left: 6px; margin-bottom: 4px;">
                        <div style="font-weight: bold; font-size: 7px; color: #1f2937; line-height: 1;">${exp.jobTitle}</div>
                        <div style="font-size: 6px; color: #9333ea; font-weight: 500;">${exp.company} • ${exp.location} • ${exp.duration}</div>
                        <div style="font-size: 6px; color: #6b7280; margin-top: 1px; line-height: 1;">${exp.responsibility}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              
              ${data.education && data.education.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 4px; padding: 8px; margin-bottom: 8px;">
                  <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 4px;">
                    <div style="width: 4px; height: 12px; background: #666; border-radius: 2px;"></div>
                    <h2 style="font-size: 10px; font-weight: bold; margin: 0;">Education</h2>
                  </div>
                  ${data.education.map(edu => `
                    <div style="border-left: 4px solid #eee; padding-left: 8px; margin-bottom: 4px;">
                      <div style="font-weight: bold; font-size: 8px; color: #333;">${edu.degree}</div>
                      <div style="font-size: 7px; color: #666;">${edu.university}, ${edu.location}</div>
                      <div style="font-size: 7px; color: #666;">${edu.graduationYear}</div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
              
              ${data.languages && data.languages.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 3px; padding: 6px; margin-bottom: 6px;">
                  <div style="display: flex; align-items: center; gap: 3px; margin-bottom: 4px;">
                    <div style="width: 3px; height: 10px; background: #9333ea; border-radius: 1px;"></div>
                    <h2 style="font-size: 9px; font-weight: bold; margin: 0; color: #1f2937;">Languages</h2>
                  </div>
                  <div style="display: flex; flex-wrap: wrap; gap: 2px;">
                    ${data.languages.map(lang => `
                      <span style="background: #f3e8ff; border: 1px solid #e9d5ff; color: #6b21a8; padding: 1px 4px; border-radius: 8px; font-size: 6px; font-weight: 500;">
                        ${lang.name}
                      </span>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              
              ${data.interests && data.interests.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 3px; padding: 6px; margin-bottom: 6px;">
                  <div style="display: flex; align-items: center; gap: 3px; margin-bottom: 4px;">
                    <div style="width: 3px; height: 10px; background: #9333ea; border-radius: 1px;"></div>
                    <h2 style="font-size: 9px; font-weight: bold; margin: 0; color: #1f2937;">Interests</h2>
                  </div>
                  <div style="display: flex; flex-wrap: wrap; gap: 2px;">
                    ${data.interests.map(interest => `
                      <span style="background: #f3e8ff; border: 1px solid #e9d5ff; color: #6b21a8; padding: 1px 4px; border-radius: 8px; font-size: 6px; font-weight: 500;">
                        ${interest.name}
                      </span>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              
              ${data.certifications && data.certifications.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 4px; padding: 8px; margin-bottom: 8px;">
                  <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 6px;">
                    <div style="width: 4px; height: 12px; background: #9333ea; border-radius: 2px;"></div>
                    <h2 style="font-size: 10px; font-weight: bold; margin: 0; color: #1f2937;">Certifications</h2>
                  </div>
                  <div style="margin-bottom: 4px;">
                    ${data.certifications.map(cert => `
                      <div style="border-left: 3px solid #e9d5ff; padding-left: 8px; margin-bottom: 6px;">
                        <div style="font-weight: bold; font-size: 8px; color: #1f2937; line-height: 1.1;">${cert.name}</div>
                        <div style="font-size: 7px; color: #9333ea; font-weight: 500;">${cert.issuer} • ${cert.date}</div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
              
              ${data.achievements && data.achievements.length > 0 ? `
                <div style="border: 1px solid #ddd; border-radius: 4px; padding: 8px; margin-bottom: 8px;">
                  <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 6px;">
                    <div style="width: 4px; height: 12px; background: #9333ea; border-radius: 2px;"></div>
                    <h2 style="font-size: 10px; font-weight: bold; margin: 0; color: #1f2937;">Achievements</h2>
                  </div>
                  <div style="display: flex; flex-wrap: wrap; gap: 3px;">
                    ${data.achievements.map(achievement => `
                      <span style="background: #f3e8ff; border: 1px solid #e9d5ff; color: #6b21a8; padding: 2px 6px; border-radius: 12px; font-size: 7px; font-weight: 500;">
                        ${achievement.title}
                      </span>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }
      }
      
      // Add to document temporarily
      document.body.appendChild(tempContainer);
      
      // Wait for the temporary container to be properly rendered
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log("Temporary container dimensions:", {
        width: tempContainer.scrollWidth,
        height: tempContainer.scrollHeight,
        offsetWidth: tempContainer.offsetWidth,
        offsetHeight: tempContainer.offsetHeight
      });
      
      // Generate canvas using html2canvas
      const canvas = await html2canvas(tempContainer, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: tempContainer.scrollWidth || 794, // 794px = 210mm at 96dpi
        height: tempContainer.scrollHeight || 1123, // 1123px = 297mm at 96dpi
        scrollX: 0,
        scrollY: 0,
        windowWidth: tempContainer.scrollWidth || 794,
        windowHeight: tempContainer.scrollHeight || 1123,
        foreignObjectRendering: false, // Changed to false to prevent rendering issues
        removeContainer: false, // Changed to false to prevent premature removal
        onclone: (clonedDoc) => {
          // Ensure the cloned element has proper dimensions for print
          const clonedElement = clonedDoc.body.firstChild;
          if (clonedElement) {
            clonedElement.style.width = '210mm';
            clonedElement.style.maxWidth = '210mm';
            clonedElement.style.margin = '0';
            clonedElement.style.padding = '10mm';
            clonedElement.style.boxSizing = 'border-box';
            clonedElement.style.backgroundColor = '#ffffff';
            clonedElement.style.overflow = 'visible';
            clonedElement.style.color = '#000000'; // Ensure text is black
          }
        }
      });
      
      // Remove temporary container
      document.body.removeChild(tempContainer);
      
      console.log("Canvas generated successfully:", {
        width: canvas.width,
        height: canvas.height
      });
      
      // Create PDF
      const pdf = new jsPDF("p", "mm", "a4");
      
      // Convert canvas to JPEG
      const imgData = canvas.toDataURL('image/jpeg', 0.9);
      
      // Calculate dimensions
      const imgWidth = 190; // A4 width with margins
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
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
      <div ref={ref} className="max-w-4xl mx-auto bg-gray-50 text-gray-900 p-4 resume-page print:hidden border-2 border-gray-800 shadow-2xl">
        {/* Gradient Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-t-lg mb-3">
          <div className="text-center">
            <h1 className="text-2xl font-bold">{data.personalInformation?.fullName || ''}</h1>
            <p className="text-sm opacity-90 mb-2">{data.personalInformation?.location || ''}</p>
            <div className="flex justify-center gap-2 flex-wrap">
              {data.personalInformation?.email && (
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                  <FaEnvelope className="text-xs" />
                  <span className="text-xs">{data.personalInformation.email}</span>
                </div>
              )}
              {data.personalInformation?.phoneNumber && (
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                  <FaPhone className="text-xs" />
                  <span className="text-xs">{data.personalInformation.phoneNumber}</span>
                </div>
              )}
              {data.personalInformation?.linkedIn && (
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                  <FaLinkedin className="text-xs" />
                  <span className="text-xs">LinkedIn</span>
                </div>
              )}
              {data.personalInformation?.gitHub && (
                <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                  <FaGithub className="text-xs" />
                  <span className="text-xs">GitHub</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {/* About Me Section */}
          <div className="bg-white rounded-lg p-3 shadow-sm border">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-4 bg-purple-600 rounded"></div>
              <h2 className="text-base font-semibold text-gray-800">Summary</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-xs">{data.summary}</p>
          </div>

          {/* Skills Section */}
          {data.skills && data.skills.length > 0 ? (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 bg-purple-600 rounded"></div>
                <h2 className="text-base font-semibold text-gray-800">Skills</h2>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {data.skills.map((skill, i) => (
                  <div key={i} className="bg-purple-50 rounded-lg p-2 text-center">
                    <div className="font-semibold text-gray-800 text-xs">{skill.title}</div>
                    <div className="text-xs text-purple-600 mt-0.5">{skill.level}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Experience Section */}
          {data.experience?.length > 0 && (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 bg-purple-600 rounded"></div>
                <h2 className="text-base font-semibold text-gray-800">Experience</h2>
              </div>
              <div className="space-y-2">
                {data.experience.map((exp, i) => (
                  <div key={i} className="border-l-4 border-gray-200 pl-2">
                    <div className="font-semibold text-gray-800 text-xs">{exp.jobTitle}</div>
                    <div className="text-xs text-gray-600">{exp.company} • {exp.location} • {exp.duration}</div>
                    <div className="text-xs text-gray-600 mt-0.5">{exp.responsibility}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects Section */}
          {data.projects && data.projects.length > 0 && (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 bg-purple-600 rounded"></div>
                <h2 className="text-base font-semibold text-gray-800">Projects</h2>
              </div>
              <div className="space-y-2">
                {data.projects.map((project, i) => (
                  <div key={i} className="border-l-4 border-gray-200 pl-2">
                    <div className="font-semibold text-gray-800 text-xs">{project.title}</div>
                    <div className="text-xs text-gray-600 mt-0.5">{project.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education Section */}
          <div className="bg-white rounded-lg p-3 shadow-sm border">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-4 bg-purple-600 rounded"></div>
              <h2 className="text-base font-semibold text-gray-800">Education</h2>
            </div>
            {data.education.map((edu, i) => (
              <div key={i} className="border-l-4 border-gray-200 pl-2">
                <div className="font-semibold text-gray-800 text-xs">{edu.degree}</div>
                <div className="text-xs text-gray-600">{edu.university}, {edu.location}</div>
                <div className="text-xs text-gray-600">{edu.graduationYear}</div>
              </div>
            ))}
          </div>

          {/* Certifications Section */}
          {data.certifications?.length > 0 && data.certifications.some(cert => cert.title && cert.title.trim()) && (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-1 h-6 bg-purple-600 rounded mt-1 flex-shrink-0"></div>
                <h2 className="text-base font-semibold text-gray-800 self-center">Certifications</h2>
              </div>
              <div className="space-y-2">
                {data.certifications.map((cert, i) => (
                  cert.title && cert.title.trim() ? (
                    <div key={i} className="border-l-2 border-purple-200 pl-3 py-1">
                      <div className="font-semibold text-gray-800 text-sm">{cert.title}</div>
                      <div className="text-xs text-gray-600">{cert.issuingOrganization || cert.issuer} • {cert.year || cert.date}</div>
                      {cert.extraInformation && <div className="text-xs text-gray-600 mt-1">{cert.extraInformation}</div>}
                    </div>
                  ) : null
                ))}
              </div>
            </div>
          )}

          {/* Achievements Section */}
          {data.achievements?.length > 0 && data.achievements.some(ach => ach.title && ach.title.trim()) && (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-1 h-6 bg-purple-600 rounded mt-1 flex-shrink-0"></div>
                <h2 className="text-base font-semibold text-gray-800 self-center">Achievements</h2>
              </div>
              <div className="space-y-2">
                {data.achievements.map((achievement, i) => (
                  achievement.title && achievement.title.trim() ? (
                    <div key={i} className="border-l-2 border-purple-200 pl-3 py-1">
                      <div className="font-semibold text-gray-800 text-sm">{achievement.title}</div>
                      <div className="text-xs text-gray-600">{achievement.year}</div>
                      {achievement.extraInformation && <div className="text-xs text-gray-600 mt-1">{achievement.extraInformation}</div>}
                    </div>
                  ) : null
                ))}
              </div>
            </div>
          )}

          {/* Languages Section */}
          {data.languages?.length > 0 && (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 bg-purple-600 rounded"></div>
                <h2 className="text-base font-semibold text-gray-800">Languages</h2>
              </div>
              <div className="flex flex-wrap gap-1">
                {data.languages.map((lang, i) => (
                  <span key={i} className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full text-xs">
                    {lang.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Interests Section */}
          {data.interests?.length > 0 && (
            <div className="bg-white rounded-lg p-3 shadow-sm border">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1 h-4 bg-purple-600 rounded"></div>
                <h2 className="text-base font-semibold text-gray-800">Interests</h2>
              </div>
              <div className="flex flex-wrap gap-1">
                {data.interests.map((interest, i) => (
                  <span key={i} className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full text-xs">
                    {interest.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Print view - A4 optimized layout */}
      <div className="hidden print:block">
        <div ref={printRef} className="w-[210mm] bg-white text-gray-900 p-[10mm] border-2 border-gray-800">
          {/* Simplified Header for print */}
          <div className="border-b pb-2 mb-3">
            <div className="text-center">
              <h1 className="text-lg font-bold">{data.personalInformation?.fullName || ''}</h1>
              <p className="text-xs opacity-80 mb-1">{data.personalInformation?.location || ''}</p>
              <div className="flex justify-center gap-2 flex-wrap">
                {data.personalInformation?.email && (
                  <span className="text-xs">{data.personalInformation.email}</span>
                )}
                {data.personalInformation?.phoneNumber && (
                  <span className="text-xs">{data.personalInformation.phoneNumber}</span>
                )}
                {data.personalInformation?.linkedIn && (
                  <span className="text-xs">LinkedIn</span>
                )}
                {data.personalInformation?.gitHub && (
                  <span className="text-xs">GitHub</span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {/* About Me Section */}
            <div className="border border-gray-200 rounded p-2">
              <div className="flex items-center gap-1 mb-1">
                <div className="w-1 h-3 bg-gray-600 rounded"></div>
                <h2 className="text-xs font-semibold">About Me</h2>
              </div>
              <p className="text-gray-700 leading-tight text-xxs">{data.summary}</p>
            </div>

            {/* Skills Section */}
            {data.skills && data.skills.length > 0 ? (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-1 h-3 bg-purple-600 rounded"></div>
                  <h2 className="text-xs font-semibold">Skills</h2>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {data.skills.map((skill, i) => (
                    <div key={i} className="bg-purple-50 rounded p-1 text-center">
                      <div className="font-semibold text-gray-800 text-xxs">{skill.title}</div>
                      <div className="text-xxs text-purple-600">{skill.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Experience Section */}
            {data.experience?.length > 0 && (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-1 h-3 bg-gray-600 rounded"></div>
                  <h2 className="text-xs font-semibold">Experience</h2>
                </div>
                <div className="space-y-1">
                  {data.experience.map((exp, i) => (
                    <div key={i} className="border-l-2 border-gray-200 pl-1">
                      <div className="font-semibold text-gray-800 text-xxs">{exp.jobTitle}</div>
                      <div className="text-xxs text-gray-600">{exp.company} • {exp.location} • {exp.duration}</div>
                      <div className="text-xxs text-gray-600 mt-0.5">{exp.responsibility}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects Section */}
            {data.projects && data.projects.length > 0 && (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-1 h-3 bg-gray-600 rounded"></div>
                  <h2 className="text-xs font-semibold">Projects</h2>
                </div>
                <div className="space-y-1">
                  {data.projects.map((project, i) => (
                    <div key={i} className="border-l-2 border-gray-200 pl-1">
                      <div className="font-semibold text-gray-800 text-xxs">{project.title}</div>
                      <div className="text-xxs text-gray-600 mt-0.5">{project.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education Section */}
            <div className="border border-gray-200 rounded p-2">
              <div className="flex items-center gap-1 mb-1">
                <div className="w-1 h-3 bg-gray-600 rounded"></div>
                <h2 className="text-xs font-semibold">Education</h2>
              </div>
              {data.education.map((edu, i) => (
                <div key={i} className="border-l-2 border-gray-200 pl-1">
                  <div className="font-semibold text-gray-800 text-xxs">{edu.degree}</div>
                  <div className="text-xxs text-gray-600">{edu.university}, {edu.location}</div>
                  <div className="text-xxs text-gray-600">{edu.graduationYear}</div>
                </div>
              ))}
            </div>

            {/* Certifications Section */}
            {data.certifications?.length > 0 && data.certifications.some(cert => cert.title && cert.title.trim()) && (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-start gap-2 mb-2">
                  <div className="w-1 h-4 bg-purple-600 rounded mt-0.5 flex-shrink-0"></div>
                  <h2 className="text-xs font-semibold self-center">Certifications</h2>
                </div>
                <div className="space-y-1">
                  {data.certifications.map((cert, i) => (
                    cert.title && cert.title.trim() ? (
                      <div key={i} className="border-l-2 border-purple-200 pl-2 py-0.5">
                        <div className="font-semibold text-gray-800 text-xxs">{cert.title}</div>
                        <div className="text-xxs text-purple-600">{cert.issuingOrganization || cert.issuer} • {cert.year || cert.date}</div>
                      </div>
                    ) : null
                  ))}
                </div>
              </div>
            )}

            {/* Achievements Section */}
            {data.achievements?.length > 0 && data.achievements.some(ach => ach.title && ach.title.trim()) && (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-start gap-2 mb-2">
                  <div className="w-1 h-4 bg-purple-600 rounded mt-0.5 flex-shrink-0"></div>
                  <h2 className="text-xs font-semibold self-center">Achievements</h2>
                </div>
                <div className="space-y-1">
                  {data.achievements.map((achievement, i) => (
                    achievement.title && achievement.title.trim() ? (
                      <div key={i} className="border-l-2 border-purple-200 pl-2 py-0.5">
                        <div className="font-semibold text-gray-800 text-xxs">{achievement.title}</div>
                        <div className="text-xxs text-gray-600">{achievement.year}</div>
                        {achievement.extraInformation && <div className="text-xxs text-gray-600 mt-0.5">{achievement.extraInformation}</div>}
                      </div>
                    ) : null
                  ))}
                </div>
              </div>
            )}

            {/* Languages Section */}
            {data.languages?.length > 0 && (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-1 h-3 bg-purple-600 rounded"></div>
                  <h2 className="text-xs font-semibold">Languages</h2>
                </div>
                <div className="flex flex-wrap gap-1">
                  {data.languages.map((lang, i) => (
                    <span key={i} className="bg-purple-50 text-purple-700 px-1 py-0.5 rounded text-xxs">
                      {lang.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Interests Section */}
            {data.interests?.length > 0 && (
              <div className="border border-gray-200 rounded p-2">
                <div className="flex items-center gap-1 mb-1">
                  <div className="w-1 h-3 bg-purple-600 rounded"></div>
                  <h2 className="text-xs font-semibold">Interests</h2>
                </div>
                <div className="flex flex-wrap gap-1">
                  {data.interests.map((interest, i) => (
                    <span key={i} className="bg-purple-50 text-purple-700 px-1 py-0.5 rounded text-xxs">
                      {interest.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 print:hidden">
        <button className="btn btn-primary" onClick={download}>Print</button>
      </div>
    </>
  );
};

export default ResumeTemplateCompact;
