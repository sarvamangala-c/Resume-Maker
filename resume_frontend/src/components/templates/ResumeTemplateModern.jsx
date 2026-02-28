import React, { useRef } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const ResumeTemplateModern = ({ data }) => {
  const ref = useRef(null);
  const download = async () => {
    try {
      console.log("Starting PDF generation for Modern template...");

      // Check if ref exists
      if (!ref.current) {
        throw new Error("Resume reference not found");
      }

      console.log("Resume ref dimensions:", {
        offsetWidth: ref.current.offsetWidth,
        offsetHeight: ref.current.offsetHeight,
        scrollWidth: ref.current.scrollWidth,
        scrollHeight: ref.current.scrollHeight,
        clientWidth: ref.current.clientWidth,
        clientHeight: ref.current.clientHeight
      });

      // Generate canvas using html2canvas with improved configuration
      const canvas = await html2canvas(ref.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: ref.current.scrollWidth || ref.current.offsetWidth || 794, // 794px = 210mm at 96dpi
        height: ref.current.scrollHeight || ref.current.offsetHeight || 1123, // 1123px = 297mm at 96dpi
        scrollX: 0,
        scrollY: 0,
        windowWidth: ref.current.scrollWidth || 794,
        windowHeight: ref.current.scrollHeight || 1123,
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
        dataURL: canvas.toDataURL('image/jpeg', 0.1).substring(0, 50) + '...'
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
      <div ref={ref} className="max-w-4xl mx-auto bg-base-100 text-base-content p-10 shadow-2xl border border-gray-800 print:hidden resume-page">
        <div className="flex justify-between items-start border-b pb-4">
          <div>
            <h1 className="text-5xl font-extrabold text-primary tracking-tight">{data.personalInformation.fullName}</h1>
            <p className="opacity-70">{data.personalInformation.location}</p>
          </div>
          <div className="text-right text-sm opacity-80">
            <div>{data.personalInformation.email}</div>
            <div>{data.personalInformation.phoneNumber}</div>
            {data.personalInformation.gitHub && <div>{data.personalInformation.gitHub}</div>}
            {data.personalInformation.linkedIn && <div>{data.personalInformation.linkedIn}</div>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-8">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold">Summary</h2>
              <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
              <p className="mt-1">{data.summary}</p>
            </section>

            {data.experience?.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold">Experience</h2>
                <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                <div className="space-y-4">
                  {data.experience.map((e, i) => (
                    <div key={i} className="bg-base-200 p-4 rounded border">
                      <div className="font-semibold">{e.jobTitle}</div>
                      <div className="text-sm opacity-80">{e.company} • {e.location} • {e.duration}</div>
                      <div className="text-sm mt-1">{e.responsibility}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.projects?.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold">Projects</h2>
                <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                <div className="space-y-4">
                  {data.projects.map((p, i) => (
                    <div key={i} className="bg-base-200 p-4 rounded border">
                      <div className="font-semibold">{p.title}</div>
                      <div className="text-sm">{p.description}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.achievements?.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold">Achievements</h2>
                <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                <ul className="list-disc ml-6 text-sm">
                  {data.achievements.map((a, i) => (
                    <li key={i}>{a.title} — {a.year}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="space-y-8">
              {data.skills && data.skills.length > 0 ? (
                <section>
                  <h2 className="text-2xl font-semibold">Skills</h2>
                  <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((s, i) => (
                      <span key={i} className="badge badge-outline badge-primary px-3 py-2 text-sm">{s.title} — {s.level}</span>
                    ))}
                  </div>
                </section>
              ) : null}

            <section>
              <h2 className="text-2xl font-semibold">Education</h2>
              <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
              {data.education.map((ed, i) => (
                <div key={i} className="mt-2 text-sm">
                  <div className="font-semibold">{ed.degree}</div>
                  <div className="opacity-80">{ed.university} • {ed.location} • {ed.graduationYear}</div>
                </div>
              ))}
            </section>

            {data.certifications?.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold">Certifications</h2>
                <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                <ul className="list-disc ml-5 text-sm">
                  {data.certifications.map((c, i) => (<li key={i}>{c.title} ({c.year})</li>))}
                </ul>
              </section>
            )}

            {data.languages?.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold">Languages</h2>
                <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                <ul className="list-disc ml-5 text-sm">
                  {data.languages.map((l, i) => (<li key={i}>{l.name}</li>))}
                </ul>
              </section>
            )}

            {data.interests?.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold">Interests</h2>
                <div className="h-0.5 bg-primary/40 mt-1 mb-3"/>
                <ul className="list-disc ml-5 text-sm">
                  {data.interests.map((it, i) => (<li key={i}>{it.name}</li>))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Print view - A4 optimized layout */}
      <div className="hidden print:block">
        <div ref={ref} className="w-[210mm] bg-white text-gray-900 p-[10mm]">
          <div className="flex justify-between items-start border-b pb-2">
            <div>
              <h1 className="text-2xl font-bold">{data.personalInformation.fullName}</h1>
              <p className="text-xs opacity-80">{data.personalInformation.location}</p>
            </div>
            <div className="text-right text-xs opacity-80">
              <div>{data.personalInformation.email}</div>
              <div>{data.personalInformation.phoneNumber}</div>
              {data.personalInformation.gitHub && <div>{data.personalInformation.gitHub}</div>}
              {data.personalInformation.linkedIn && <div>{data.personalInformation.linkedIn}</div>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="space-y-4">
              <section>
                <h2 className="text-base font-semibold">Summary</h2>
                <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                <p className="text-xs">{data.summary}</p>
              </section>

              {data.experience?.length > 0 && (
                <section>
                  <h2 className="text-base font-semibold">Experience</h2>
                  <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                  <div className="space-y-2">
                    {data.experience.map((e, i) => (
                      <div key={i} className="bg-gray-50 p-2 rounded border">
                        <div className="font-semibold text-xs">{e.jobTitle}</div>
                        <div className="text-xs opacity-80">{e.company} • {e.location} • {e.duration}</div>
                        <div className="text-xs mt-1">{e.responsibility}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {data.projects?.length > 0 && (
                <section>
                  <h2 className="text-base font-semibold">Projects</h2>
                  <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                  <div className="space-y-2">
                    {data.projects.map((p, i) => (
                      <div key={i} className="bg-gray-50 p-2 rounded border">
                        <div className="font-semibold text-xs">{p.title}</div>
                        <div className="text-xs">{p.description}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {data.achievements?.length > 0 && (
              <section>
                <h2 className="text-base font-semibold">Achievements</h2>
                <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                <ul className="list-disc ml-4 text-xs">
                  {data.achievements.map((a, i) => (
                    <li key={i}>{a.title} — {a.year}</li>
                  ))}
                </ul>
              </section>
            )}
            </div>

            <div className="space-y-4">
              {data.skills && data.skills.length > 0 ? (
                <section>
                  <h2 className="text-base font-semibold">Skills</h2>
                  <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                  <div className="flex flex-wrap gap-1">
                    {data.skills.map((s, i) => (
                      <span key={i} className="bg-gray-100 px-2 py-1 rounded text-xs">{s.title} — {s.level}</span>
                    ))}
                  </div>
                </section>
              ) : null}

              <section>
                <h2 className="text-base font-semibold">Education</h2>
                <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                {data.education.map((ed, i) => (
                  <div key={i} className="mt-1 text-xs">
                    <div className="font-semibold">{ed.degree}</div>
                    <div className="opacity-80">{ed.university} • {ed.location} • {ed.graduationYear}</div>
                  </div>
                ))}
              </section>

              {data.certifications?.length > 0 && (
                <section>
                  <h2 className="text-base font-semibold">Certifications</h2>
                  <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                  <ul className="list-disc ml-3 text-xs">
                    {data.certifications.map((c, i) => (<li key={i}>{c.title} ({c.year})</li>))}
                  </ul>
                </section>
              )}

              {data.languages?.length > 0 && (
                <section>
                  <h2 className="text-base font-semibold">Languages</h2>
                  <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                  <ul className="list-disc ml-3 text-xs">
                    {data.languages.map((l, i) => (<li key={i}>{l.name}</li>))}
                  </ul>
                </section>
              )}

              {data.interests?.length > 0 && (
                <section>
                  <h2 className="text-base font-semibold">Interests</h2>
                  <div className="h-0.5 bg-gray-400 mt-1 mb-2"/>
                  <ul className="list-disc ml-3 text-xs">
                    {data.interests.map((it, i) => (<li key={i}>{it.name}</li>))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-4 print:hidden">
        <button className="btn btn-primary" onClick={download}>Print</button>
      </div>
    </>
  );
};

export default ResumeTemplateModern;
