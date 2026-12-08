import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import { profileIdentity } from "../Utils/homepage";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileIdentity.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Personal Invitation */}
          <div className="lg:col-span-6">
            <SectionHeader
              index="06 / Contact"
              title="Have an interesting idea or opportunity? Let's connect."
              description="I'm open to Full-Stack AI Engineer and MERN Stack Developer roles, thoughtful product teams, and engineering collaborations."
            />
          </div>

          {/* Right: Clean Minimal Contact Directory */}
          <Reveal className="lg:col-span-6" delay={0.06}>
            <StaggerGroup
              className="divide-y divide-[#E4E0D8] border-y border-[#E4E0D8]"
              stagger={0.04}
            >
              <StaggerItem>
                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    Email
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${profileIdentity.email}`}
                      className="editorial-link text-sm font-medium text-[#18181B] hover:text-[#9A3412] sm:text-base"
                    >
                      {profileIdentity.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 border border-[#D6D1C7] bg-white px-2.5 py-1 font-mono text-[11px] text-[#52525B] transition-all duration-150 hover:border-[#18181B] hover:text-[#18181B] active:scale-95"
                    >
                      {copiedEmail ? (
                        <>
                          <FiCheck className="h-3 w-3 text-[#9A3412]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    LinkedIn
                  </span>
                  <a
                    href={profileIdentity.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm font-medium text-[#18181B] hover:text-[#9A3412] sm:text-base"
                  >
                    <span>linkedin.com/in/nikki-chaurasia</span>
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    GitHub
                  </span>
                  <a
                    href={profileIdentity.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm font-medium text-[#18181B] hover:text-[#9A3412] sm:text-base"
                  >
                    <span>github.com/nikkich422</span>
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    Phone
                  </span>
                  <a
                    href={profileIdentity.phoneHref}
                    className="editorial-link text-sm font-medium text-[#18181B] hover:text-[#9A3412] sm:text-base"
                  >
                    {profileIdentity.phone}
                  </a>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    Location
                  </span>
                  <span className="text-sm font-medium text-[#3F3F46] sm:text-base">
                    {profileIdentity.location}
                  </span>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
