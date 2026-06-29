import React from "react";
import AchievementCard from "./AchievementCard";
import { AchievementData } from "../Utils/AchievementData";

const Achievements = () => {
  return (
    <section id="achievements">
      <h1 className="text-center font-semibold text-blue-900 text-3xl md:text-5xl mb-10">
        Coding Profiles & Achievements
      </h1>

      <div className="flex flex-col gap-8">
        {AchievementData.map((achievement, index) => (
          <AchievementCard
            key={`${achievement.platform}-${index}`}
            achievement={achievement}
          />
        ))}
      </div>
    </section>
  );
};

export default Achievements;