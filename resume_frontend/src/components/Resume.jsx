import React from "react";
import "daisyui/dist/full.css";
import ResumeTemplateClassic from "./templates/ResumeTemplateClassic";
import ResumeTemplateModern from "./templates/ResumeTemplateModern";
import ResumeTemplateCompact from "./templates/ResumeTemplateCompact";

const Resume = ({ data, template = "classic" }) => {
  if (template === "modern") return <ResumeTemplateModern data={data} />;
  if (template === "compact") return <ResumeTemplateCompact data={data} />;
  return <ResumeTemplateClassic data={data} />;
};

export default Resume;