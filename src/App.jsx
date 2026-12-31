import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

const pages = [
  { path: "/", label: "Home", Component: Home },
  { path: "/about", label: "About", Component: About },
  { path: "/projects", label: "Projects", Component: Projects },
  { path: "/experience", label: "Experience", Component: Experience },
  { path: "/skills", label: "Skills", Component: Skills },
  { path: "/contact", label: "Contact", Component: Contact },
];

export default function App() {

  const { pathname } = useLocation();
  
  useEffect(() => {
    const page = pages.find((page) => page.path === pathname);
    document.title =
      page && pathname !== "/"
        ? page.label + " | Umar Hussain"
        : "Umar Hussain | Software Engineering Student";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <Navbar pages={pages} key={pathname} />
      <main>
        <Routes>
          {pages.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          {pages.slice(1).map(({ path }) => (
            <Route
              key={path}
              path={path + ".html"}
              element={<Navigate to={path} replace />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
