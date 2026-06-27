import React from "react";

const ExperienceCard = ({ experience }) => {
  return (
    <div className="w-full flex md:flex-row flex-col justify-center items-center mb-10">
      <div className="md:w-[200px] w-[150px] flex justify-center items-center">
        <img
          src={experience.logo}
          alt={experience.company}
          className="w-full p-5 rounded-full bg-gray-50 shadow-2xl"
        />
      </div>

      <div className="w-10/12 md:w-8/12 bg-gray-50 rounded-lg m-5 shadow-xl">
        <div className="bg-blue-300 rounded-t-lg flex flex-col gap-4 p-4">
          <h1 className="font-bold text-blue-950 text-xl md:text-2xl flex md:flex-row flex-col justify-between">
            {experience.company}
            <span className="text-lg md:text-xl">
              {experience.duration}
            </span>
          </h1>

          <h2 className="font-bold text-blue-950 text-lg md:text-xl">
            {experience.role}
          </h2>
        </div>

        <div className="text-md md:text-xl font-semibold text-blue-900 p-4 flex flex-col gap-3">
          {experience.points.map((point, index) => (
            <p key={index}>⚡ {point}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;