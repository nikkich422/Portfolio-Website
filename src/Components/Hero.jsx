import { motion } from "framer-motion";
import { FiArrowDown, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { profileIdentity } from "../Utils/homepage";
import SafeImage from "./SafeImage";
import { EDITORIAL_EASE } from "../Utils/motionConfig";

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="border-b border-[#E4E0D8] bg-[#FAF9F6] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Masthead Meta Row */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E0D8] pb-4 font-mono text-[11px] uppercase tracking-wider text-[#71717A]"
        >
          <span>{profileIdentity.roleLine}</span>
          <span>
            {profileIdentity.location} · {profileIdentity.experience} Experience
          </span>
        </motion.div>

        {/* Full-Width Magazine Headline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
          className="pt-8 pb-10 sm:pt-10 sm:pb-12"
        >
          <h1 className="max-w-4xl font-serif text-3xl font-normal leading-[1.14] tracking-tight text-[#18181B] sm:text-5xl lg:text-[3.35rem]">
            Building Scalable Web Applications &amp;{" "}
            <span className="italic text-[#9A3412]">
              Intelligent AI-Powered Products.
            </span>
          </h1>
        </motion.div>

        {/* Asymmetric Editorial Spread: Portrait Left + Personal Narrative Right */}
        <div className="grid grid-cols-1 items-start gap-10 border-t border-[#E4E0D8] pt-8 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-4"
          >
            <figure className="group max-w-[280px] sm:max-w-[320px] lg:max-w-none">
              <div className="aspect-[4/5] overflow-hidden border border-[#D6D1C7] bg-[#EFECE6] p-1.5 transition-colors duration-300 group-hover:border-[#B45309]/50">
                <div className="h-full w-full overflow-hidden">
                  <SafeImage
                    src={profileIdentity.profileImage}
                    alt={`${profileIdentity.name} — ${profileIdentity.primaryTitle}`}
                    width={420}
                    height={525}
                    loading="eager"
                    fallbackLabel={profileIdentity.name}
                    className="h-full w-full object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[#71717A]">
                <span>Fig. 01 — {profileIdentity.name}</span>
                <span>@ {profileIdentity.currentCompany}</span>
              </figcaption>
            </figure>
          </motion.div>

          {/* Personal Intro, Focus & Links */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.16, ease: EDITORIAL_EASE }}
            >
              <p className="text-lg leading-relaxed text-[#27272A] sm:text-xl sm:leading-relaxed">
                {profileIdentity.heroIntro}
              </p>

              {/* Quiet Focus Note */}
              <div className="mt-7 border-l-2 border-[#B45309] pl-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412]">
                  Current Focus
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                  {profileIdentity.currentFocus}
                </p>
              </div>

              {/* Navigation Actions (Zero Resume Button) */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("projects");
                  }}
                  className="group inline-flex items-center gap-2 bg-[#18181B] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9A3412] hover:shadow-[0_4px_14px_rgba(154,52,18,0.18)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
                >
                  <span>Explore Selected Work</span>
                  <FiArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("contact");
                  }}
                  className="editorial-link text-sm font-medium text-[#18181B] hover:text-[#9A3412]"
                >
                  <span>Get in touch</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={profileIdentity.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-sm font-medium text-[#52525B] hover:text-[#18181B]"
                >
                  <span>GitHub</span>
                  <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={profileIdentity.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-sm font-medium text-[#52525B] hover:text-[#9A3412]"
                >
                  <span>LinkedIn</span>
                  <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Editorial Facts Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-12 grid grid-cols-1 gap-5 border-t border-[#E4E0D8] pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Experience
                </p>
                <p className="mt-1 font-serif text-2xl text-[#18181B]">
                  2+ Years
                </p>
                <p className="mt-0.5 text-xs text-[#52525B]">
                  MERN Stack @ OSWAL
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Problem Solving
                </p>
                <p className="mt-1 font-serif text-2xl text-[#18181B]">
                  350+ DSA
                </p>
                <p className="mt-0.5 text-xs text-[#52525B]">
                  Top 10 Institute on GFG
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Optimization
                </p>
                <p className="mt-1 font-serif text-2xl text-[#18181B]">
                  20% · 30%
                </p>
                <p className="mt-0.5 text-xs text-[#52525B]">
                  API &amp; frontend load gains
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
