import PropTypes from "prop-types";
import { FiArrowUpRight } from "react-icons/fi";
import SafeImage from "./SafeImage";

const EducationCard = ({ education }) => {
  return (
    <article className="border-t border-[#E4E0D8] pt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <SafeImage
            src={education.logo}
            alt={`${education.college} logo`}
            width={48}
            height={48}
            loading="lazy"
            fallbackLabel="EDU"
            className="h-12 w-12 shrink-0 rounded-md border border-[#E4E0D8] bg-white object-contain p-1.5"
          />
          <div>
            <h3 className="text-lg font-semibold text-[#18181B]">
              {education.degree}
            </h3>
            <p className="text-sm text-[#52525B]">{education.college}</p>
            <p className="mt-1 font-mono text-xs text-[#71717A]">
              {education.duration}
            </p>
          </div>
        </div>

        {education.cgpa && (
          <span className="w-fit border border-[#E4E0D8] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs font-medium text-[#18181B]">
            {education.cgpa}
          </span>
        )}
      </div>

      <ul className="mt-4 space-y-1.5 text-sm text-[#52525B] sm:pl-16">
        {education.points.map((point, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-[#A1A1AA]" aria-hidden="true">
              —
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 sm:pl-16">
        <a
          href={education.website}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link text-xs font-medium text-[#52525B] hover:text-[#1D4ED8]"
        >
          <span>Institution website</span>
          <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

EducationCard.propTypes = {
  education: PropTypes.shape({
    college: PropTypes.string.isRequired,
    degree: PropTypes.string.isRequired,
    duration: PropTypes.string.isRequired,
    cgpa: PropTypes.string,
    logo: PropTypes.string.isRequired,
    website: PropTypes.string.isRequired,
    points: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

export default EducationCard;
