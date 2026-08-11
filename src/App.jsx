// src/App.jsx
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import HomePage from "./routes/HomePage.jsx";
import ProjectsPage from "./routes/ProjectsPage.jsx";
import ProjectDetailPage from "./routes/ProjectDetailPage.jsx";
import ExperiencePage from "./routes/ExperiencePage.jsx";
import ArticlesPage from "./routes/ArticlesPage.jsx";
import LiveAppsPage from "./routes/LiveAppsPage.jsx";
import NotFoundPage from "./routes/NotFoundPage.jsx";

import { profile } from "./data/profile.js";
import { asset } from "./lib/asset.js";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "nav-link",
          isActive
            ? "nav-link-active"
            : "",
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash, location.search]);
  return null;
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("theme");
    return savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const goToContact = () => {
    const scroll = () => {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (location.pathname === "/") {
      scroll();
      return;
    }
    navigate("/");
    setTimeout(scroll, 60);
  };

  return (
    <div className="site-shell min-h-screen">
      <ScrollToTop />

      <header className="app-header">
        <div className="app-nav">
            <NavLink to="/" className="brand-mark">
              <img
                src={asset("/avatar/profile.jpg")}
                alt="Fahad Shaikh"
                className="h-9 w-9 rounded-full object-cover"
                loading="eager"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <span>{profile.name}</span>
            </NavLink>

            <nav className="app-links" aria-label="Primary navigation">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/projects">Projects</NavItem>
              <NavItem to="/experience">Experience</NavItem>
              <NavItem to="/articles">Articles</NavItem>
              <NavItem to="/apps">Live Apps</NavItem>
              <button
                type="button"
                onClick={goToContact}
                className="nav-link"
              >
                Contact
              </button>
            </nav>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span aria-hidden="true">{theme === "dark" ? "Light" : "Dark"}</span>
              <span className="theme-toggle-dot" />
            </button>
        </div>
      </header>

      <main className="app-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/apps" element={<LiveAppsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>

        <footer className="app-footer">
          <div id="contact" className="footer-content scroll-mt-24">
            <div className="footer-label">CONTACT</div>
            <div className="footer-contact">
              <div>
                Email:{" "}
                <a href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              <div className="mt-1">Phone: {profile.phone}</div>
            </div>
            <div className="footer-copyright">
              © {new Date().getFullYear()} {profile.name}.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
