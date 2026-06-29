import React from "react";

const AchievementCard = ({ achievement }) => {
  return (
    <div className="w-full flex md:flex-row flex-col items-center justify-center">
      <div className="md:w-[180px] w-[140px]">
        <img
          src={achievement.logo}
          alt={achievement.platform}
          className="w-full p-5 rounded-full bg-white shadow-xl"
        />
      </div>

      <div className="w-10/12 md:w-8/12 bg-gray-50 rounded-lg shadow-xl m-5">
        <div className="bg-blue-300 rounded-t-lg p-4">
          <h1 className="text-2xl font-bold text-blue-950">
            {achievement.platform}
          </h1>
        </div>

        <div className="p-4">
          {achievement.stats.map((item, index) => (
            <p
              key={index}
              className="font-medium text-blue-900 mb-2"
            >
              ⚡ {item}
            </p>
          ))}

          <div className="text-right mt-4">
            <a
              href={achievement.profile}
              target="_blank"
              rel="noreferrer"
            >
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                View Profile
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementCard;