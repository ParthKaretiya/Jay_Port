import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import Preloader from "./components/layout/Preloader";
import SmoothScroll, { useSmoothScroll } from "./components/layout/SmoothScroll";
import About from "./components/sections/About";
import BlueprintReveal from "./components/sections/BlueprintReveal";
import Contact from "./components/sections/Contact";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import MarqueeStrip from "./components/sections/MarqueeStrip";
import Process from "./components/sections/Process";
import ProfileFAQ from "./components/sections/ProfileFAQ";
import Services from "./components/sections/Services";
import Stats from "./components/sections/Stats";
import Testimonials from "./components/sections/Testimonials";
import TrustedStrip from "./components/sections/TrustedStrip";
import CustomCursor from "./components/ui/CustomCursor";

const NotFound = lazy(() => import("./pages/NotFound"));

function HomePage({ preloaderDone }) {
  return (
    <>
      <Hero preloaderDone={preloaderDone} />
      <TrustedStrip />
      <About />
      <Stats />
      <Services />
      <Process />
      <MarqueeStrip />
      <BlueprintReveal />
      <Experience />
      <Testimonials />
      <ProfileFAQ />
      <Contact />
    </>
  );
}

function PortfolioContent({ preloaderDone }) {
  const location = useLocation();
  const { scrollTo } = useSmoothScroll();

  // Handle cross-route hash navigation (e.g., clicking a nav link from 404 -> /#contact)
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const target = location.hash;
      const timer = setTimeout(() => {
        scrollTo(target, { offset: -68 });
      }, 80);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.pathname, location.hash, scrollTo]);

  return (
    <div className="relative min-h-screen bg-white text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-sm focus:bg-[#0A0A0A] focus:px-4 focus:py-2.5 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <CustomCursor />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <Routes>
          <Route path="/" element={<HomePage preloaderDone={preloaderDone} />} />
          <Route
            path="*"
            element={
              <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-white" />}>
                <NotFound />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <SmoothScroll>
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <PortfolioContent preloaderDone={preloaderDone} />
    </SmoothScroll>
  );
}
