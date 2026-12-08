import ExperienceCard from "./ExperienceCard";
import SectionHeader from "./SectionHeader";
import { experienceData } from "../Utils/ExperienceData";

const Experience = () => {
  return (
    <section
      id="experience"
      className="border-b border-[#E4E0D8] bg-[#F3F0EA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02 / Experience"
          title="Production Engineering at OSWAL"
          description="Owning full-stack MERN features from requirement analysis through query tuning, deployment, and production debugging."
        />

        <div className="space-y-10">
          {experienceData.map((experience, index) => (
            <ExperienceCard
              key={`${experience.company}-${index}`}
              experience={experience}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
