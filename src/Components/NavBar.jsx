import React from "react";
import { Link } from "react-router-dom";
import DrawerNav from "./DrawerNav";

const NavBar = () => {
  return (
    <div className="h-20 md:h-32 flex justify-between items-center px-5 z-10 w-full">
      <div className="flex">
        <div className="md:hidden inline-block">
          <DrawerNav />
        </div>
        <Link to="/">
          <h1 className="font-bold text-2xl md:text-3xl text-black md:px-6">
            {" "}
            &lt;{" "}
            <span className="font-semibold text-blue-900">
              Nikki Chaurasia /
            </span>{" "}
            &gt;
          </h1>
        </Link>
      </div>
      <div>
        <ul className="md:flex gap-8 hidden">
          <Link to="/">
            <li className="text-2xl hover:bg-white p-3 cursor-pointer">Home</li>
          </Link>
          <Link to="/education">
            <li className="text-2xl hover:bg-white p-3 cursor-pointer">
              Education
            </li>
          </Link>
          <Link to="experience">
            <li className="text-2xl hover:bg-white p-3 cursor-pointer">
              Experience
            </li>
          </Link>
          <Link to="projects">
            <li className="text-2xl hover:bg-white p-3 cursor-pointer">
              Projects
            </li>
          </Link>
          <Link to="achievements">
            <li className="text-2xl hover:bg-white p-3 cursor-pointer">
              Achievements
            </li>
          </Link>
          <Link to="contact">
            <li className="text-2xl hover:bg-white p-3 cursor-pointer">
              Contact Me
            </li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
