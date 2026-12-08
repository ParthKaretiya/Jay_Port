import React, { useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";

/**
 * 404 Not Found page with proper document title and noindex directive.
 */
export function NotFound() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "404 — Page Not Found | Jay Karetiya";

    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  return (
    <section className="flex min-h-screen items-center bg-white py-28">
      <Container className="text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF5A00]">
          ERROR // 404
        </span>
        <h1 className="mt-4 font-display text-[clamp(3.5rem,12vw,7.5rem)] font-semibold leading-none text-[#0A0A0A]">
          404
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
          This page coordinate does not exist. Return to the main portfolio to view Mr.
          Jay Karetiya&apos;s Civil Engineering &amp; Diamond Business profile.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/" variant="primary" size="lg">
            <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default NotFound;
