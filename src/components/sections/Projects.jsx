import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowUpRight, FiCompass, FiFileText, FiHexagon, FiLayers } from "react-icons/fi";
import Button from "../ui/Button";
import Container from "../ui/Container";
import LazyImage from "../ui/LazyImage";
import ProjectDetailModal from "./ProjectDetailModal";
import projectsData, { PROJECT_CATEGORIES } from "../../data/projects";
import useReducedMotion from "../../hooks/useReducedMotion";

const CATEGORY_ICON = {
  "Diamond Market": FiHexagon,
  "Civil Engineering": FiCompass,
  "Academic / CAD": FiFileText,
};

/**
 * Sticky-left + 2-column showcase grid matching Screenshot 2:
 * - Sticky left editorial column with two-tone heading, tracked descriptors, dashed rule & filter controls
 * - Right 2-column rounded-xl visual cards with centered dark emblem badge & clean bottom caption row
 */
export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const navigate = useNavigate();
  const { slug } = useParams();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (slug) {
      const match = projectsData.find((p) => p.slug === slug);
      setSelectedProject(match || null);
    } else {
      setSelectedProject(null);
    }
  }, [slug]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openProject = (project) => {
    setSelectedProject(project);
    navigate(`/projects/${project.slug}`, { preventScrollReset: true });
  };

  const closeProject = () => {
    setSelectedProject(null);
    navigate("/", { preventScrollReset: true });
  };

  return (
    <section
      id="projects"
      className="relative border-b border-zinc-300 bg-white py-24 sm:py-32"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT STICKY EDITORIAL COLUMN */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#FF5A00]">
              PROJECTS
            </span>

            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#0A0A0A]">
              <span className="block">Diamond trade &amp;</span>
              <span className="block text-zinc-500">civil engineering</span>
              <span className="block text-zinc-500">field work.</span>
            </h2>

            <div className="mt-5 space-y-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
              <p>BHAVNAGAR · JASDAN ·</p>
              <p>AMRELI · SURAT ·</p>
              <p>AHMEDABAD (LDCE &apos;26)</p>
            </div>

            <div className="my-6 border-b border-zinc-300" />

            <p className="text-sm leading-relaxed text-zinc-600">
              Real-world portfolio spanning 1 year in the Bhavnagar, Jasdan, Amreli &amp;
              Surat diamond markets alongside 1 year of Civil site, BBS &amp; CAD work.
            </p>

            {/* Category Filters */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="mt-6 flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white"
                        : "border-zinc-300 bg-white text-zinc-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {activeCategory !== "All" && (
              <div className="mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveCategory("All")}
                >
                  View all projects
                </Button>
              </div>
            )}
          </div>

          {/* RIGHT 2-COLUMN PROJECT CARD GRID */}
          <div className="lg:col-span-8">
            <motion.div
              layout={!prefersReducedMotion}
              className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => {
                  const Icon = CATEGORY_ICON[project.category] || FiLayers;
                  return (
                    <motion.article
                      key={project.id}
                      layout={!prefersReducedMotion}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.35,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        data-cursor="VIEW"
                        className="group w-full text-left focus-visible:outline-none"
                      >
                        {/* Sharp Card Visual with Centered Emblem Badge */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-zinc-300 bg-[#0B0E14] transition-colors duration-200 group-hover:border-[#0A0A0A]">
                          <LazyImage
                            src={project.coverImage}
                            alt={project.title}
                            category={project.category}
                            code={project.id.toUpperCase()}
                            accentColor={project.palette?.accent}
                            className="h-full w-full"
                            imgClassName="group-hover:scale-105"
                          />

                          {/* Sharp centered icon badge */}
                          <div
                            aria-hidden="true"
                            className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-white/25 bg-[#0A0A0A] text-white transition-transform duration-200 group-hover:scale-110 group-hover:border-[#FF5A00]"
                          >
                            <Icon className="h-5 w-5 text-[#FF5A00]" />
                          </div>

                          {project.beforeAfter && (
                            <span className="absolute left-3 top-3 rounded-sm bg-white px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A]">
                              Before / After
                            </span>
                          )}

                          <span
                            aria-hidden="true"
                            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-sm bg-white text-[#0A0A0A] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          >
                            <FiArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        {/* Crisp Caption Row: Title Left + Category Right */}
                        <div className="mt-3 flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-base font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#FF5A00]">
                            {project.title}
                          </h3>
                          <span className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                            {project.category}
                          </span>
                        </div>
                      </button>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            projects={projectsData}
            onClose={closeProject}
            onSelectProject={openProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
