import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import {
  additionalProjects,
  featuredProjects,
  flagshipProject,
} from "../Utils/Project";
import SafeImage from "./SafeImage";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const Projects = () => {
  const [brainStore, foodyZone] = featuredProjects;

  return (
    <section
      id="projects"
      className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04 / Selected Work"
          title="Flagship AI Product & Full-Stack Builds"
          description="Each project tackles a concrete problem—from LLM-driven voice mock interviews to full-stack e-commerce and live API experiences."
        />

        {/* 01 · FLAGSHIP CASE STUDY: AI INTERVIEWIQ */}
        <Reveal>
          <article className="group border border-[#D6D1C7] bg-white p-6 transition-all duration-300 hover:border-[#B45309]/50 hover:shadow-[0_12px_30px_-12px_rgba(24,24,27,0.08)] sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D8] pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#9A3412]">
                  Project 01 · Flagship
                </span>
                <span className="text-[#D4D4D8]" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-xs text-[#71717A]">
                  {flagshipProject.category}
                </span>
              </div>

              <div className="flex items-center gap-5 text-sm font-medium">
                <a
                  href={flagshipProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#18181B] hover:text-[#9A3412]"
                >
                  <span>Live Demo</span>
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={flagshipProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[#52525B] hover:text-[#18181B]"
                >
                  <span>GitHub</span>
                  <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Large Visual Frame */}
              <div className="lg:col-span-7">
                <div className="aspect-[16/9] w-full overflow-hidden border border-[#E4E0D8] bg-[#F3F0EA]">
                  <SafeImage
                    src={flagshipProject.img}
                    alt="AI InterviewIQ platform landing interface"
                    width={1421}
                    height={769}
                    loading="lazy"
                    fallbackLabel="AI InterviewIQ Preview"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-2.5 font-mono text-[11px] text-[#71717A]">
                  ai-interview-agent-1-4xaq.onrender.com · React, Redux, Node.js, OpenRouter, MongoDB
                </p>
              </div>

              {/* Concise Case Study Copy */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-[#18181B] sm:text-4xl">
                    {flagshipProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                    {flagshipProject.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#E4E0D8] pt-4 text-sm text-[#3F3F46]">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412]">
                        Problem
                      </p>
                      <p className="mt-1 leading-relaxed">
                        {flagshipProject.problemStatement}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412]">
                        Architecture
                      </p>
                      <p className="mt-1 leading-relaxed">
                        {flagshipProject.engineeringImplementation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E4E0D8] pt-4">
                  {flagshipProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#E4E0D8] bg-[#FAF9F6] px-2 py-0.5 font-mono text-[11px] text-[#3F3F46] transition-colors duration-150 hover:border-[#18181B]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 6-Step AI Pipeline Ribbon */}
            <div className="mt-9 border-t border-[#E4E0D8] pt-6">
              <p className="mb-4 font-mono text-xs uppercase tracking-wider text-[#71717A]">
                Implemented AI Workflow
              </p>
              <StaggerGroup
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6"
                stagger={0.04}
              >
                {flagshipProject.workflowSteps.map((wf, index) => (
                  <StaggerItem key={wf.step}>
                    <div className="h-full border-l border-[#D6D1C7] pl-3.5 transition-colors duration-200 hover:border-[#9A3412]">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#9A3412]">
                          {wf.step}
                        </span>
                        {index < flagshipProject.workflowSteps.length - 1 && (
                          <FiArrowRight
                            className="hidden h-3 w-3 text-[#A1A1AA] lg:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#18181B]">
                        {wf.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[#52525B]">
                        {wf.detail}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </article>
        </Reveal>

        {/* 02 · BRAIN STORE (High-Contrast Dark Ink Feature Spread) */}
        {brainStore && (
          <Reveal className="mt-12">
            <article className="group bg-[#18181B] p-6 text-[#FAF9F6] transition-shadow duration-300 hover:shadow-[0_14px_34px_-12px_rgba(24,24,27,0.3)] sm:p-9 lg:p-11">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                    Project 02 · {brainStore.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#FAF9F6] sm:text-4xl">
                    {brainStore.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                    {brainStore.description}
                  </p>

                  <ul className="mt-5 space-y-2 text-sm text-[#E4E4E7]">
                    {brainStore.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span className="text-[#F59E0B]" aria-hidden="true">
                          —
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {brainStore.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#3F3F46] bg-[#27272A] px-2.5 py-0.5 font-mono text-[11px] text-[#E4E4E7] transition-colors duration-150 hover:border-[#F59E0B]/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center gap-6 border-t border-[#27272A] pt-5 text-sm font-medium">
                    <a
                      href={brainStore.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-[#FAF9F6] hover:text-[#F59E0B]"
                    >
                      <span>Live Demo</span>
                      <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={brainStore.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-[#A1A1AA] hover:text-[#FAF9F6]"
                    >
                      <span>Source Code</span>
                      <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <div className="aspect-[16/9] w-full overflow-hidden border border-[#27272A] bg-[#27272A]">
                    <SafeImage
                      src={brainStore.img}
                      alt={`${brainStore.title} storefront screenshot`}
                      width={1434}
                      height={770}
                      loading="lazy"
                      fallbackLabel={`${brainStore.title} Preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 03 · FOODY ZONE (Open Editorial Split on Warm Paper) */}
        {foodyZone && (
          <Reveal className="mt-12">
            <article className="group grid grid-cols-1 items-center gap-8 border-t border-[#18181B] pt-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="aspect-[16/9] w-full overflow-hidden border border-[#D6D1C7] bg-white p-1.5 transition-colors duration-300 group-hover:border-[#B45309]/50">
                  <div className="h-full w-full overflow-hidden">
                    <SafeImage
                      src={foodyZone.img}
                      alt={`${foodyZone.title} restaurant listing screenshot`}
                      width={1750}
                      height={842}
                      loading="lazy"
                      fallbackLabel={`${foodyZone.title} Preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#9A3412]">
                  Project 03 · {foodyZone.category}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#18181B] sm:text-4xl">
                  {foodyZone.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {foodyZone.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-[#3F3F46]">
                  {foodyZone.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-[#9A3412]" aria-hidden="true">
                        —
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {foodyZone.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#E4E0D8] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#3F3F46] transition-colors duration-150 hover:border-[#18181B]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-6 text-sm font-medium">
                  <a
                    href={foodyZone.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[#18181B] hover:text-[#9A3412]"
                  >
                    <span>Live Demo</span>
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={foodyZone.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[#52525B] hover:text-[#18181B]"
                  >
                    <span>Source Code</span>
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 04 · OTHER BUILDS (Ruled Editorial Archive) */}
        <div className="mt-16 border-t border-[#E4E0D8] pt-10">
          <Reveal className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-serif text-2xl font-medium text-[#18181B]">
              Additional Web Applications
            </h3>
            <span className="font-mono text-xs text-[#71717A]">
              Streamify · NetflixGPT · News Portal · Crypto Converter
            </span>
          </Reveal>

          <StaggerGroup
            className="grid grid-cols-1 gap-8 md:grid-cols-2"
            stagger={0.06}
          >
            {additionalProjects.map((project, idx) => (
              <StaggerItem key={project.project}>
                <article className="group grid grid-cols-1 gap-4 border-t border-[#E4E0D8] pt-5 transition-colors duration-200 hover:border-[#9A3412]/50 sm:grid-cols-12 sm:items-start">
                  <div className="sm:col-span-5">
                    <div className="aspect-[16/9] w-full overflow-hidden border border-[#D6D1C7] bg-white">
                      <SafeImage
                        src={project.img}
                        alt={`${project.title} screenshot`}
                        width={800}
                        height={450}
                        loading="lazy"
                        fallbackLabel={`${project.title} Preview`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412]">
                      0{idx + 4} · {project.category}
                    </p>
                    <h4 className="mt-1 text-lg font-semibold text-[#18181B] transition-colors duration-200 group-hover:text-[#9A3412]">
                      {project.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] sm:text-[13px]">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#E4E0D8] bg-white px-2 py-0.5 font-mono text-[10px] text-[#52525B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3.5 flex items-center gap-5 text-xs font-medium">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[#18181B] hover:text-[#9A3412]"
                      >
                        <span>Live</span>
                        <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[#52525B] hover:text-[#18181B]"
                      >
                        <span>GitHub</span>
                        <FiArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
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

export default Projects;
