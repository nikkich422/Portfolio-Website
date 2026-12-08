import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

const Error = () => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF9F6] px-5 py-20">
      <div className="max-w-md border border-[#E4E0D8] bg-white p-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
          404 · Page Not Found
        </span>
        <h1 className="mt-2 font-serif text-2xl font-medium text-[#18181B]">
          This route does not exist
        </h1>
        <p className="mt-2 text-sm text-[#52525B]">
          Return to the homepage to view my experience, projects, and contact details.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-[#18181B] px-4 py-2 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#9A3412]"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
};

export default Error;
