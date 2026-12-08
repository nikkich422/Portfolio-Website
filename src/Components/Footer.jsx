import { profileIdentity } from "../Utils/homepage";

const Footer = () => {
  return (
    <footer className="border-t border-[#E4E0D8] bg-[#FAF9F6]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
        <div className="text-xs text-[#71717A]">
          <span className="font-serif text-sm font-medium text-[#18181B]">
            {profileIdentity.name}
          </span>
          <span className="mx-2 text-[#D4D4D8]" aria-hidden="true">
            ·
          </span>
          <span>Full-Stack AI Engineer | MERN Stack Developer</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52525B]">
          <a
            href={profileIdentity.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-[#18181B]"
          >
            GitHub
          </a>
          <a
            href={profileIdentity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link hover:text-[#B45309]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileIdentity.email}`}
            className="editorial-link hover:text-[#B45309]"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
