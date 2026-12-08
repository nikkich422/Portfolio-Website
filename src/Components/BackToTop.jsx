import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { EDITORIAL_EASE } from "../Utils/motionConfig";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 inline-flex h-10 w-10 items-center justify-center border border-[#D6D1C7] bg-[#FAF9F6] text-[#18181B] shadow-[0_2px_10px_rgba(24,24,27,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#18181B] hover:bg-[#18181B] hover:text-[#FAF9F6] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
        >
          <FiArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
