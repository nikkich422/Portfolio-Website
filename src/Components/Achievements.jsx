import AchievementCard from "./AchievementCard";
import SectionHeader from "./SectionHeader";
import { AchievementData, achievementHighlights } from "../Utils/AchievementData";
import { StaggerGroup, StaggerItem } from "./MotionPrimitives";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="border-b border-[#E4E0D8] bg-[#FFFFFF] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05 / Achievements"
          title="DSA Milestones & Coding Profiles"
          description="Algorithmic problem-solving track record paired with measurable production speedups."
        />

        {/* Typographic Stat Strip */}
        <StaggerGroup
          className="grid grid-cols-1 gap-6 border-y border-[#18181B] py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          stagger={0.05}
        >
          {achievementHighlights.map((item) => (
            <StaggerItem key={item.title}>
              <div>
                <p className="font-serif text-4xl font-normal text-[#18181B]">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#18181B]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#71717A]">
                  {item.subtitle}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Coding Profile Directory */}
        <StaggerGroup className="mt-4 divide-y divide-[#E4E0D8]" stagger={0.06}>
          {AchievementData.map((achievement) => (
            <StaggerItem key={achievement.platform}>
              <AchievementCard achievement={achievement} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default Achievements;
