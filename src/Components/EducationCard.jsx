import React from "react";

const EducationCard = ({ education }) => {
  return (
    <div className="w-full flex md:flex-row flex-col justify-center items-center">
      <div className="md:w-[200px] w-[150px] flex justify-center items-center">
        <img
          className="w-full p-5 rounded-full bg-gray-50 shadow-2xl"
          src={education.logo}
          alt={education.college}
        />
      </div>

      <div className="w-10/12 md:w-8/12 bg-gray-50 rounded-lg m-5 shadow-xl">
        <div className="bg-blue-300 rounded-t-lg flex flex-col gap-4 p-4">
          <h1 className="font-bold text-blue-950 text-xl md:text-2xl flex md:flex-row flex-col justify-between">
            {education.college}
            <span className="text-lg md:text-xl">
              {education.duration}
            </span>
          </h1>

          <h2 className="font-bold text-blue-950 text-lg md:text-xl">
            {education.degree}
          </h2>
        </div>

        <div className="text-md md:text-xl font-semibold text-blue-900 p-4 flex flex-col gap-3">
          {education.points.map((point, index) => (
            <p key={index}>⚡ {point}</p>
          ))}

          <div className="text-right">
            <a
              href={education.website}
              target="_blank"
              rel="noreferrer"
            >
              <button className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                Visit Website
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationCard;