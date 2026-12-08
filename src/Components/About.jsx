import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import { EducationData } from "../Utils/EducationData";
import { profileIdentity } from "../Utils/homepage";
import SafeImage from "./SafeImage";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const About = () => {
  return (
    <section
      id="about"
      className="border-b border-[#E4E0D8] bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="01 / About"
          title="Background & Engineering Perspective"
        />

        {/* Magazine Essay Spread: Pull Quote Left + Story Right */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5" delay={0.04}>
            <blockquote className="border-t-2 border-[#18181B] pt-5 font-serif text-2xl italic leading-snug text-[#18181B] sm:text-[1.65rem]">
              &ldquo;{profileIdentity.aboutPullQuote}&rdquo;
            </blockquote>
            <div className="mt-6 space-y-1 font-mono text-xs text-[#71717A]">
              <p>Indore, Madhya Pradesh, India</p>
              <p>MCA Graduate · MERN &amp; AI Engineering</p>
            </div>
          </Reveal>

          <Reveal
            className="space-y-4 text-base leading-relaxed text-[#3F3F46] sm:text-[17px] lg:col-span-7"
            delay={0.1}
          >
            {profileIdentity.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        {/* Two-Column Academic Transcript */}
        <div className="mt-14 border-t border-[#E4E0D8] pt-10">
          <Reveal y={8}>
            <p className="mb-6 font-mono text-xs uppercase tracking-wider text-[#71717A]">
              Education
            </p>
          </Reveal>

          <StaggerGroup
            className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12"
            stagger={0.08}
          >
            {EducationData.map((edu) => (
              <StaggerItem key={edu.college}>
                <article className="border-t border-[#18181B]/20 pt-5 transition-colors duration-200 hover:border-[#9A3412]/50">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="flex items-start gap-3.5">
                      <SafeImage
                        src={edu.logo}
                        alt={`${edu.college} logo`}
                        width={40}
                        height={40}
                        loading="lazy"
                        fallbackLabel="EDU"
                        className="h-10 w-10 shrink-0 border border-[#E4E0D8] bg-white object-contain p-1"
                      />
                      <div>
                        <h3 className="text-base font-semibold text-[#18181B]">
                          {edu.degree}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#52525B]">
                          {edu.college}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#71717A]">
                          {edu.duration}
                        </p>
                      </div>
                    </div>

                    {edu.cgpa && (
                      <span className="w-fit shrink-0 border border-[#D6D1C7] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs font-medium text-[#9A3412]">
                        {edu.cgpa}
                      </span>
                    )}
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[#52525B]">
                    {edu.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#A1A1AA]" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <a
                      href={edu.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-xs font-medium text-[#52525B] hover:text-[#9A3412]"
                    >
                      <span>Institution website</span>
                      <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};

export default About;
