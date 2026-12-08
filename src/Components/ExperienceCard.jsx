import PropTypes from "prop-types";
import SafeImage from "./SafeImage";
import { Reveal, StaggerGroup, StaggerItem } from "./MotionPrimitives";

const ExperienceCard = ({ experience }) => {
  return (
    <article className="border-t border-[#18181B] pt-8">
      {/* Top Role Header & Impact Strip */}
      <Reveal className="flex flex-col gap-6 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-start gap-4">
          <SafeImage
            src={experience.logo}
            alt={`${experience.company} logo`}
            width={52}
            height={52}
            loading="lazy"
            fallbackLabel={experience.company}
            className="h-13 w-13 shrink-0 border border-[#D6D1C7] bg-white object-contain p-1.5"
          />
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#9A3412]">
              {experience.duration} · {experience.location}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#18181B] sm:text-3xl">
              {experience.role} — {experience.company}
            </h3>
          </div>
        </div>

        {experience.highlights && (
          <div className="flex flex-wrap gap-8 border-t border-[#D6D1C7] pt-4 lg:border-t-0 lg:pt-0">
            {experience.highlights.slice(0, 2).map((item) => (
              <div key={item.label}>
                <p className="font-serif text-3xl text-[#18181B]">
                  {item.metric}
                </p>
                <p className="text-xs text-[#52525B]">{item.label}</p>
              </div>
            ))}
          </div>
        )}
      </Reveal>

      {/* 2-Column Numbered Engineering Contributions */}
      <StaggerGroup
        className="grid grid-cols-1 gap-x-10 gap-y-4 border-t border-[#D6D1C7] pt-7 md:grid-cols-2"
        stagger={0.035}
      >
        {experience.points.map((point, index) => (
          <StaggerItem key={index}>
            <div className="group flex items-start gap-3.5 text-sm leading-relaxed text-[#27272A] transition-colors duration-200 hover:text-[#18181B] sm:text-[15px]">
              <span className="mt-0.5 font-mono text-xs text-[#9A3412] transition-transform duration-200 group-hover:translate-x-0.5">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{point}</span>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </article>
  );
};

ExperienceCard.propTypes = {
  experience: PropTypes.shape({
    company: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    duration: PropTypes.string.isRequired,
    location: PropTypes.string,
    logo: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(
      PropTypes.shape({
        metric: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
      })
    ),
    points: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

export default ExperienceCard;
