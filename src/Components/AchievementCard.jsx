import PropTypes from "prop-types";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import SafeImage from "./SafeImage";

const AchievementCard = ({ achievement }) => {
  return (
    <article className="group grid grid-cols-1 gap-4 py-6 transition-colors duration-200 hover:bg-[#FAF9F6]/60 md:grid-cols-12 md:items-start md:gap-8">
      <div className="flex items-center gap-3.5 md:col-span-4">
        {achievement.logo ? (
          <SafeImage
            src={achievement.logo}
            alt={`${achievement.platform} logo`}
            width={40}
            height={40}
            loading="lazy"
            fallbackLabel={achievement.platform}
            className="h-10 w-10 shrink-0 border border-[#E4E0D8] bg-white object-contain p-1.5 transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E4E0D8] bg-[#FAF9F6] text-[#18181B] transition-transform duration-200 group-hover:scale-105">
            <FiGithub className="h-4 w-4" aria-hidden="true" />
          </div>
        )}
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-[#18181B]">
            {achievement.platform}
          </h3>
          <p className="truncate font-mono text-xs text-[#71717A]">
            {achievement.handle}
          </p>
        </div>
      </div>

      <div className="md:col-span-5">
        {achievement.badge && (
          <p className="mb-2 font-mono text-xs font-medium text-[#9A3412]">
            {achievement.badge}
          </p>
        )}
        <ul className="space-y-1.5 text-sm text-[#52525B]">
          {achievement.stats.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-[#A1A1AA]" aria-hidden="true">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-3 md:text-right">
        <a
          href={achievement.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link text-sm font-medium text-[#18181B] hover:text-[#9A3412]"
        >
          <span>View profile</span>
          <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

AchievementCard.propTypes = {
  achievement: PropTypes.shape({
    platform: PropTypes.string.isRequired,
    logo: PropTypes.string,
    profile: PropTypes.string.isRequired,
    handle: PropTypes.string,
    badge: PropTypes.string,
    stats: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

export default AchievementCard;
