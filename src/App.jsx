import ReactDOM from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { Outlet, RouterProvider, createBrowserRouter } from "react-router-dom";
import "./App.css";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";
import BackToTop from "./Components/BackToTop";
import Home from "./Components/Home";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Education from "./Components/Education";
import Achievements from "./Components/Achievements";
import Error from "./Components/Error.jsx";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#FAF9F6] text-[#18181B] flex flex-col">
        <NavBar />
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/experience",
        element: <Experience />,
      },
      {
        path: "/projects",
        element: <Projects />,
      },
      {
        path: "/education",
        element: <Education />,
      },
      {
        path: "/achievements",
        element: <Achievements />,
      },
    ],
  },
]);

export default App;

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={appRouter} />
);
