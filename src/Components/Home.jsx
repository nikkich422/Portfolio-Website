import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Expertise from "./Expertise";
import Projects from "./Projects";
import Achievements from "./Achievements";
import Contact from "./Contact";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      }
    }
  }, [location.state]);

  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Projects />
      <Achievements />
      <Contact />
    </main>
  );
};

export default Home;
