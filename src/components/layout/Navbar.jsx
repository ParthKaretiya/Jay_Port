import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiFileText, FiRefreshCw } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Magnetic from "../ui/Magnetic";
import { useSmoothScroll } from "./SmoothScroll";
import useReducedMotion from "../../hooks/useReducedMotion";
import siteData from "../../data/site";

/**
 * Permanently sticky top Navbar with:
 * - Accurate scroll-position scroll-spy across all sections (works with pinned sections)
 * - Cross-route navigation (works from / and any subroute like 404)
 * - Full-screen staggered mobile menu drawer with keyboard Escape support
 */
export function Navbar() {
  const { scrollTo, stop, start } = useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll progress, sticky shadow, and active section reliably
  useEffect(() => {
    const updateOnScroll = () => {
      const currentY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;

      setScrollProgress(progress);
      setIsScrolled(currentY > 16);

      if (location.pathname !== "/") {
        setActiveSection("");
        return;
      }

      // If scrolled to the very bottom, highlight Contact
      if (docHeight > 0 && currentY >= docHeight - 60) {
        setActiveSection("#contact");
        return;
      }

      const triggerOffset = window.innerHeight * 0.28;
      let currentActive = siteData.navLinks[0]?.href || "#hero";

      for (const item of siteData.navLinks) {
        const id = item.href.replace("#", "");
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          currentActive = item.href;
        }
      }

      setActiveSection(currentActive);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    window.addEventListener("resize", updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      stop();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      start();
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && mobileOpen) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, stop, start]);

  const handleNavClick = (event, href) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();

    const wasMobileOpen = mobileOpen;
    if (wasMobileOpen) {
      document.body.style.overflow = "";
      start();
      setMobileOpen(false);
    }

    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    const performScroll = () => {
      if (href === "#hero") {
        scrollTo(0);
      } else {
        scrollTo(href, { offset: -68 });
      }
    };

    if (wasMobileOpen) {
      requestAnimationFrame(performScroll);
    } else {
      performScroll();
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-zinc-300 bg-white transition-shadow duration-200 ${
          isScrolled ? "shadow-[0_2px_10px_rgba(10,10,10,0.06)]" : ""
        }`}
      >
        {/* Ultra-thin scroll progress bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[#FF5A00]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <Container>
          <nav
            aria-label="Primary Navigation"
            className="flex h-[68px] items-center justify-between gap-6"
          >
            {/* Wordmark */}
            <a
              href="/#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="inline-flex items-baseline gap-2 focus-visible:outline-none"
              aria-label={`${siteData.fullName} — Back to top`}
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
                JAY KARETIYA
              </span>
              <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500 sm:inline">
                BUSINESSMAN
              </span>
            </a>

            {/* Centered Navigation Links */}
            <ul className="hidden items-center gap-6 lg:flex">
              {siteData.navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={`/${link.href}`}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-2 text-xs font-semibold transition-colors duration-200 ${
                        isActive
                          ? "text-[#0A0A0A]"
                          : "text-zinc-500 hover:text-[#0A0A0A]"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF5A00]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={siteData.about.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors duration-200 hover:text-[#FF5A00]"
                >
                  <span>Resume</span>
                  <FiArrowUpRight className="h-3.5 w-3.5 text-[#FF5A00]" aria-hidden="true" />
                </a>
              </li>
            </ul>

            {/* Refresh + Tablet Resume + Solid Dark CTA + Mobile Toggle */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.location.reload()}
                aria-label="Refresh page"
                title="Refresh page"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-zinc-300 bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:text-[#FF5A00]"
              >
                <FiRefreshCw className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="hidden sm:block lg:hidden">
                <Button
                  href={siteData.about.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="sm"
                >
                  <FiFileText className="h-3.5 w-3.5 text-[#FF5A00]" aria-hidden="true" />
                  <span>Resume</span>
                </Button>
              </div>

              <div className="hidden sm:block">
                <Magnetic strength={0.2}>
                  <Button
                    href="/#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                    variant="primary"
                    size="sm"
                  >
                    Schedule consultation
                  </Button>
                </Magnetic>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-overlay"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-sm border border-zinc-300 bg-white text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] lg:hidden"
              >
                <span
                  className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ease-machinery ${
                    mobileOpen ? "translate-y-[7.5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-5 bg-current transition-opacity duration-200 ${
                    mobileOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ease-machinery ${
                    mobileOpen ? "-translate-y-[7.5px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-white pt-24 pb-10 lg:hidden"
          >
            <Container className="flex flex-1 flex-col justify-center">
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                NAVIGATION // {siteData.city.toUpperCase()}
              </p>

              <ul className="flex flex-col divide-y divide-zinc-200 border-y border-zinc-200">
                {siteData.navLinks.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : 0.04 * idx + 0.05,
                      duration: prefersReducedMotion ? 0.01 : 0.3,
                    }}
                  >
                    <a
                      href={`/${link.href}`}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`flex min-h-[54px] items-center justify-between py-3.5 font-display text-2xl font-medium ${
                        activeSection === link.href
                          ? "text-[#FF5A00]"
                          : "text-zinc-600 hover:text-[#0A0A0A]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-zinc-400">{link.number}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Button
                  href={siteData.about.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  <FiFileText className="h-4 w-4 text-[#FF5A00]" aria-hidden="true" />
                  <span>View Resume</span>
                </Button>
                <Button
                  href="/#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Schedule call
                </Button>
              </div>
            </Container>

            <Container className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5">
              <span className="font-mono text-[11px] text-zinc-600">{siteData.email}</span>
              <span className="font-mono text-[11px] text-zinc-600">{siteData.phone}</span>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
