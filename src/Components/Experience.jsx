import React from "react";
import ExperienceCard from "./ExperienceCard";
import { experienceData } from "../Utils/ExperienceData";

const Experience = () => {
  return (
    <section id="experience" className="py-10">
      {/* Header */}
      <div className="w-full flex flex-col items-center justify-center mb-16">
        <h1 className="font-semibold text-5xl md:text-7xl text-blue-900">
          Experience
        </h1>

        <h2 className="font-semibold md:text-3xl text-2xl text-blue-900 mt-4">
          Work Experience
        </h2>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-8">
        {experienceData.map((experience, index) => (
          <ExperienceCard
            key={`${experience.company}-${index}`}
            experience={experience}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;