import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import styled from "styled-components";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Background from "./components/Background";
import { SiteProvider } from "./components/SiteContext";
import Home from "./pages/Home";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";
import YuMeetCaseStudy from "./pages/caseStudies/YuMeetCaseStudy";
import SalonAICaseStudy from "./pages/caseStudies/SalonAICaseStudy";
import AutomationCaseStudy from "./pages/caseStudies/AutomationCaseStudy";

const ShellColumn = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 0 clamp(1rem, 3vw, 2.5rem);
`;

const Content = styled.main`
  flex: 1;
  outline: none;
`;

const TITLES = {
  "/resume": "Resume | Joshua Hanif",
  "/portfolio/yumeet": "yuMeet case study | Joshua Hanif",
  "/portfolio/salonai": "SalonAI case study | Joshua Hanif",
  "/portfolio/automation": "Enterprise QA Automation case study | Joshua Hanif",
};

const ScrollManager = () => {
  // Keyed on location.key so clicking the same #hash twice still scrolls.
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || "Joshua Hanif | Software Engineer";
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.replace("#", ""));
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
    return undefined;
  }, [pathname, hash, key]);

  return null;
};

const routerBasename = process.env.PUBLIC_URL
  ? process.env.PUBLIC_URL.replace(/https?:\/\/[^/]+/, "") || "/"
  : "/";

function App() {
  return (
    <Router basename={routerBasename}>
      <SiteProvider>
        <Background />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ShellColumn>
          <Navbar />
          <Content id="main" tabIndex={-1}>
            <ScrollManager />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/portfolio/yumeet" element={<YuMeetCaseStudy />} />
              <Route path="/portfolio/salonai" element={<SalonAICaseStudy />} />
              <Route path="/portfolio/automation" element={<AutomationCaseStudy />} />
              <Route path="/portfolio" element={<Navigate to="/#projects" replace />} />
              <Route path="/about" element={<Navigate to="/#about" replace />} />
              <Route path="/contact" element={<Navigate to="/#contact" replace />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Content>
          <Footer />
        </ShellColumn>
      </SiteProvider>
    </Router>
  );
}

export default App;
