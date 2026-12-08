import SectionHeader from "./SectionHeader";
import { aiEngineeringExpertise, fullStackExpertise } from "../Utils/homepage";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const Expertise = () => {
  return (
    <section
      id="expertise"
      className="border-b border-[#E4E0D8] bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03 / Technical Skills"
          title="Stack & AI Engineering Capabilities"
          description="Technologies used across production MERN systems alongside the LLM, PDF parsing, and speech pipelines built into my AI projects."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Panel (7 cols): Full-Stack Specification Matrix */}
          <div className="lg:col-span-7">
            <Reveal className="mb-4 flex items-baseline justify-between border-b border-[#18181B] pb-2.5">
              <h3 className="font-serif text-2xl font-medium text-[#18181B]">
                Full-Stack Engineering
              </h3>
              <span className="font-mono text-xs text-[#71717A]">
                MERN Stack
              </span>
            </Reveal>

            <StaggerGroup className="divide-y divide-[#E4E0D8]" stagger={0.05}>
              {fullStackExpertise.map((group) => (
                <StaggerItem key={group.category}>
                  <div className="grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <h4 className="font-mono text-xs font-medium uppercase tracking-wider text-[#71717A] sm:col-span-4">
                      {group.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5 sm:col-span-8">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#E4E0D8] bg-[#FAF9F6] px-2.5 py-1 text-xs font-medium text-[#27272A] transition-colors duration-150 hover:border-[#18181B]/45 hover:bg-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Right Panel (5 cols): Framed AI Engineering Dossier */}
          <Reveal className="lg:col-span-5" delay={0.08}>
            <aside className="border border-[#D6D1C7] bg-[#F3F0EA] p-6 transition-colors duration-300 hover:border-[#B45309]/50 sm:p-7">
              <div className="flex items-baseline justify-between border-b border-[#D6D1C7] pb-3">
                <h3 className="font-serif text-2xl font-medium text-[#18181B]">
                  AI Engineering
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412]">
                  Verified Stack
                </span>
              </div>

              <StaggerGroup
                className="mt-5 divide-y divide-[#D6D1C7]/80"
                stagger={0.04}
              >
                {aiEngineeringExpertise.capabilities.map((cap, idx) => (
                  <StaggerItem key={cap.title}>
                    <div className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] text-[#9A3412]">
                          0{idx + 1}
                        </span>
                        <h4 className="text-sm font-semibold text-[#18181B]">
                          {cap.title}
                        </h4>
                      </div>
                      <p className="mt-1 pl-6 text-xs leading-relaxed text-[#52525B] sm:text-[13px]">
                        {cap.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <div className="mt-6 border-t border-[#D6D1C7] pt-4">
                <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Implemented Libraries &amp; APIs
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {aiEngineeringExpertise.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#D6D1C7] bg-white px-2 py-0.5 font-mono text-[11px] text-[#18181B] transition-colors duration-150 hover:border-[#9A3412]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
