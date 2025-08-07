import { Children, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import About from "./components/About";
import Portofolio from "./components/Portofolio";
import Contact from "./components/Contact";
import NotFound from "./components/NotFound";
import StartFramework from "./components/StartFramework";

function App() {
  const route = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <StartFramework /> },
        { path: "/about", element: <About /> },
        { path: "/portfolio", element: <Portofolio /> },
        { path: "/contact", element: <Contact /> },
      ],
    },
    { path: "*", element: <NotFound /> },
  ]);

  return (
    <>
      <RouterProvider router={route} />
    </>
  );
}

export default App;
