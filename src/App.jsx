import { Outlet, RouterProvider, createBrowserRouter } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import ReactDOM from "react-dom/client";
import NavBar from "./Components/NavBar";
import Footer from "./Components/Footer";
import Education from "./Components/Education";
import { ChakraProvider } from "@chakra-ui/react";
import Achievements from "./Components/Achievements";

function App() {
  return (
    <div className="bg-[#edf9fe] w-full">
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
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
        element: <Achievements />
      },
    ],
    errorElement: <Error />,
  },
]);

export default App;

ReactDOM.createRoot(document.getElementById("root")).render(
  <ChakraProvider>
    <RouterProvider router={appRouter} />
  </ChakraProvider>
);
