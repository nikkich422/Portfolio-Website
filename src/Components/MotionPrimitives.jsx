import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "../Utils/motionConfig";

export const Reveal = ({
  children,
  className = "",
  delay = 0,
  y = 12,
  duration = 0.42,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

Reveal.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
  y: PropTypes.number,
  duration: PropTypes.number,
};

export const StaggerGroup = ({
  children,
  className = "",
  stagger = 0.05,
  delayChildren = 0.04,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

StaggerGroup.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  stagger: PropTypes.number,
  delayChildren: PropTypes.number,
};

export const StaggerItem = ({ children, className = "", y = 10 }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.38, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

StaggerItem.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  y: PropTypes.number,
};
