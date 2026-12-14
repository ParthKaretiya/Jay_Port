import React, { useRef, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import Container from "../ui/Container";
import Magnetic from "../ui/Magnetic";
import { useSmoothScroll } from "../layout/SmoothScroll";
import siteData from "../../data/site";

/**
 * Minimalist Editorial Footer with interactive glowing JAY KARETIYA wordmark
 * and cross-route navigation.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const wordmarkRef = useRef(null);
  const [hoverPos, setHoverPos] = useState({ x: 50, y: 50, active: false });

  const handleLink = (event, href) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();

    if (location.pathname !== "/") {
      navigate(`/${href}`);
      return;
    }

    if (href === "#hero") {
      scrollTo(0);
    } else {
      scrollTo(href, { offset: -68 });
    }
  };

  const handleBackToTop = () => {
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    scrollTo(0);
  };

  const handleMouseMove = (event) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setHoverPos({ x, y, active: true });
  };

  return (
    <footer id="footer" className="border-t border-zinc-300 bg-white pt-16 pb-10">
      <Container>
        <div className="grid gap-10 border-b border-zinc-200 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
                {siteData.name}
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                {siteData.city}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-600 sm:text-sm">
              {siteData.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
              Navigation
            </h3>
            <ul className="space-y-2">
              {siteData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    onClick={(e) => handleLink(e, link.href)}
                    className="text-xs font-medium text-zinc-700 transition-colors hover:text-[#0A0A0A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteData.about.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-zinc-700 transition-colors hover:text-[#FF5A00]"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-4 md:items-end">
            <div className="md:text-right">
              <h3 className="mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                Connect
              </h3>
              <ul className="flex flex-wrap gap-4 md:justify-end">
                {siteData.socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-zinc-700 underline-offset-4 transition-colors hover:text-[#0A0A0A] hover:underline"
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <Magnetic>
              <button
                type="button"
                onClick={handleBackToTop}
                data-cursor="TOP"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
              >
                <span>Back to Top</span>
                <FiArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Interactive Glowing Display Wordmark */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHoverPos((prev) => ({ ...prev, active: true }))}
          onMouseLeave={() => setHoverPos((prev) => ({ ...prev, active: false }))}
          className="relative my-10 overflow-hidden py-2 select-none"
          aria-hidden="true"
        >
          {/* Base crisp outlined wordmark */}
          <p
            className="text-center font-display text-[clamp(2.75rem,10vw,8.5rem)] font-bold uppercase leading-none tracking-tight text-transparent transition-all duration-300"
            style={{
              WebkitTextStroke: hoverPos.active
                ? "1.5px rgba(255, 90, 0, 0.85)"
                : "1.25px rgba(10, 10, 10, 0.22)",
              filter: hoverPos.active
                ? "drop-shadow(0 0 22px rgba(255, 90, 0, 0.45)) drop-shadow(0 0 8px rgba(255, 90, 0, 0.35))"
                : "none",
            }}
          >
            {siteData.name}
          </p>

          {/* Pointer-tracking luminous gradient fill overlay */}
          <p
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-center font-display text-[clamp(2.75rem,10vw,8.5rem)] font-bold uppercase leading-none tracking-tight text-transparent transition-opacity duration-300"
            style={{
              opacity: hoverPos.active ? 1 : 0,
              backgroundImage: `radial-gradient(240px circle at ${hoverPos.x}% ${hoverPos.y}%, #FF5A00 0%, #FF8A3D 35%, rgba(10, 10, 10, 0.85) 75%, transparent 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {siteData.name}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-zinc-300 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-zinc-500">
            © {currentYear} {siteData.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Designed &amp; developed by{" "}
            <span className="font-medium text-[#0A0A0A]">{siteData.developerCredit}</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
