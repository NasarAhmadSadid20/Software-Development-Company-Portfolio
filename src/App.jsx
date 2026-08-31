import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import Services from "./pages/Services/Services";
import About from "./pages/About/About";
import Portfolio from "./pages/Portfolio/Portfolio";
import ProjectDetail from "././pages/portfolioDetails/PortfolioDetails";
import Contact from "./pages/Contact/Contact";

function PageWrapper({ children }) {
  return <div className="animate-page">{children}</div>;
}

function App() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route
        path="/"
        element={
          <PageWrapper>
            <Home />
          </PageWrapper>
        }
      />

      <Route
        path="/services"
        element={
          <PageWrapper>
            <Services />
          </PageWrapper>
        }
      />

      <Route
        path="/about"
        element={
          <PageWrapper>
            <About />
          </PageWrapper>
        }
      />

      <Route
        path="/portfolio"
        element={
          <PageWrapper>
            <Portfolio />
          </PageWrapper>
        }
      />

      <Route
        path="/portfolio/:slug"
        element={
          <PageWrapper>
            <ProjectDetail />
          </PageWrapper>
        }
      />

      <Route
        path="/contact"
        element={
          <PageWrapper>
            <Contact />
          </PageWrapper>
        }
      />
    </Routes>
  );
}

export default App;
