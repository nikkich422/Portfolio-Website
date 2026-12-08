import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import DrawerNav from "./DrawerNav";
import { navItems, profileIdentity } from "../Utils/homepage";
import { EDITORIAL_EASE } from "../Utils/motionConfig";

const routeToSection = {
  "/": "home",
  "/education": "about",
  "/experience": "experience",
  "/projects": "projects",
  "/achievements": "achievements",
  "/contact": "contact",
};

const NavBar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(
    routeToSection[location.pathname] || "home"
  );
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection(routeToSection[location.pathname] || "home");
      return;
    }

    const sectionElements = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E4E0D8] bg-[#FAF9F6]/95 shadow-[0_1px_8px_rgba(24,24,27,0.04)]"
          : "border-b border-[#E4E0D8]/70 bg-[#FAF9F6]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate("home");
          }}
          className="group flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
        >
          <span className="font-serif text-xl font-medium tracking-tight text-[#18181B] transition-colors duration-200 group-hover:text-[#B45309]">
            {profileIdentity.name}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] text-[#71717A] transition-colors duration-200 group-hover:text-[#52525B]">
            / {profileIdentity.primaryTitle}
          </span>
        </a>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-1.5 text-sm transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                        isActive
                          ? "font-medium text-[#18181B]"
                          : "text-[#52525B] hover:text-[#18181B]"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-underline"
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B45309]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <DrawerNav activeSection={activeSection} onNavigate={handleNavigate} />
        </div>
      </div>
    </header>
  );
};

export default NavBar;
