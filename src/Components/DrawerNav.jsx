import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import PropTypes from "prop-types";
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from "react-icons/fi";
import { navItems, profileIdentity } from "../Utils/homepage";
import { EDITORIAL_EASE } from "../Utils/motionConfig";

const DrawerNav = ({ activeSection, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = (id) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        className="inline-flex items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] p-2 text-[#18181B] transition-all duration-200 hover:border-[#18181B] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
      >
        <FiMenu className="h-5 w-5" aria-hidden="true" />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <div className="fixed inset-0 z-50 flex justify-end">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 bg-[#18181B]/35"
                  onClick={() => setIsOpen(false)}
                  aria-hidden="true"
                />

                <motion.aside
                  id="mobile-navigation-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile navigation"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col justify-between overflow-y-auto border-l border-[#E4E0D8] bg-[#FAF9F6] p-6"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-4">
                      <div>
                        <p className="font-serif text-lg font-medium text-[#18181B]">
                          {profileIdentity.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#71717A]">
                          {profileIdentity.primaryTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation menu"
                        className="p-2 text-[#52525B] transition-colors duration-200 hover:text-[#18181B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
                      >
                        <FiX className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>

                    <nav aria-label="Mobile sections" className="mt-6">
                      <ul className="divide-y divide-[#E4E0D8]/70">
                        {navItems.map((item, idx) => {
                          const isActive = activeSection === item.id;
                          return (
                            <motion.li
                              key={item.id}
                              initial={{ opacity: 0, x: 10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.22,
                                delay: 0.04 + idx * 0.03,
                                ease: EDITORIAL_EASE,
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => handleLinkClick(item.id)}
                                className={`flex w-full items-center justify-between py-3 text-left text-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                                  isActive
                                    ? "font-semibold text-[#B45309]"
                                    : "text-[#52525B] hover:text-[#18181B]"
                                }`}
                              >
                                <span>{item.label}</span>
                                <span className="font-mono text-[11px] text-[#71717A]">
                                  0{idx + 1}
                                </span>
                              </button>
                            </motion.li>
                          );
                        })}
                      </ul>
                    </nav>
                  </div>

                  <div className="mt-6 border-t border-[#E4E0D8] pt-5">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                      {profileIdentity.location}
                    </p>
                    <div className="flex items-center gap-5 text-[#52525B]">
                      <a
                        href={profileIdentity.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#18181B]"
                      >
                        <FiGithub className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={profileIdentity.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn profile"
                        className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#B45309]"
                      >
                        <FiLinkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={`mailto:${profileIdentity.email}`}
                        aria-label="Send email"
                        className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#B45309]"
                      >
                        <FiMail className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

DrawerNav.propTypes = {
  activeSection: PropTypes.string.isRequired,
  onNavigate: PropTypes.func.isRequired,
};

export default DrawerNav;
