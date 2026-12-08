import PropTypes from "prop-types";
import { Reveal } from "./MotionPrimitives";

const SectionHeader = ({ index, title, description }) => {
  return (
    <Reveal className="mb-10 md:mb-12" y={10} duration={0.38}>
      {index && (
        <p className="font-mono text-xs tracking-wider text-[#71717A] uppercase">
          {index}
        </p>
      )}
      <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#18181B] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#52525B] sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
};

SectionHeader.propTypes = {
  index: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
};

export default SectionHeader;
