import EducationCard from "./EducationCard";
import SectionHeader from "./SectionHeader";
import { EducationData } from "../Utils/EducationData";

const Education = () => {
  return (
    <section id="education" className="bg-[#FAF9F6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="Education"
          title="Academic Background"
          description="Postgraduate and undergraduate computer science foundations."
        />

        <div className="space-y-8">
          {EducationData.map((education, index) => (
            <EducationCard
              key={`${education.college}-${index}`}
              education={education}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
