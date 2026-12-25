"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ProjectsProps = {
  isLight: boolean;
};

const projects = [
  {
    number: "01",
    title: "UPFC ERP",
    subtitle: "Logging Module",
    description:
      "Enterprise ERP logging module built as an independent micro-frontend and microservice.",
    technologies: [
      "Node.js",
      "Express.js",
      "Next.js",
      "React.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Nginx",
    ],
  },
  {
    number: "02",
    title: "ISKCON Goregaon",
    subtitle: "Website & Admin Portal",
    description:
      "Website and administrative portal built with a modern full-stack architecture.",
    technologies: [
      "Node.js",
      "Express.js",
      "Next.js",
      "React.js",
      "TypeScript",
      "Bootstrap",
    ],
  },
  {
    number: "03",
    title: "Connect2Insure",
    subtitle: "Insurance Platform & Admin Portal",
    description:
      "Insurance platform and administrative ecosystem built with a full-stack web architecture.",
    technologies: [
      "Node.js",
      "Express.js",
      "Next.js",
      "PostgreSQL",
      "Sequelize ORM",
    ],
  },
  {
    number: "04",
    title: "UP Tourism",
    subtitle: "Admin Portal & Mobile APIs",
    description:
      "Administrative portal and mobile APIs built with NestJS and a MongoDB backend.",
    technologies: ["NestJS", "Next.js", "TypeScript", "MongoDB"],
  },
];

const reveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Projects({ isLight }: ProjectsProps) {
  const [activeProject, setActiveProject] = useState(0);
  const projectListRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const projectList = projectListRef.current;
    if (!projectList) return;

    const projectCards = Array.from(
      projectList.querySelectorAll<HTMLElement>("[data-project-index]"),
    );
    let frame = 0;

    const updateActiveProject = () => {
      frame = 0;
      const viewportCenter = window.innerHeight / 2;
      let closestIndex = -1;
      let closestDistance = Number.POSITIVE_INFINITY;

      for (const project of projectCards) {
        const rect = project.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = Number(project.dataset.projectIndex);
        }
      }

      if (Number.isInteger(closestIndex) && closestIndex >= 0) {
        setActiveProject(closestIndex);
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveProject);
    };

    updateActiveProject();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="projects"
      className={`relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 md:px-10 md:py-36 lg:px-16 lg:py-40 ${
        isLight ? "text-neutral-950" : "text-white"
      }`}
    >
      <div className="relative mx-auto max-w-7xl">
        {/* HEADER */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          className="mb-20"
        >
          <div
            className={`mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] ${
              isLight ? "text-neutral-700" : "text-neutral-300"
            }`}
          >
            <span
              className={`h-px w-10 ${
                isLight ? "bg-neutral-300" : "bg-white/20"
              }`}
            />

            <span>02 / Projects</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <h2
              className={`max-w-5xl text-[clamp(3.25rem,11vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em] md:text-8xl lg:text-[8rem] ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              Selected
              <br />
              <span
                className={isLight ? "text-indigo-500" : "text-indigo-300"}
              >
                work.
              </span>
            </h2>

            <p
              className={`max-w-sm text-sm leading-7 md:text-base ${
                isLight ? "text-neutral-700" : "text-neutral-300"
              }`}
            >
              A selection of systems, platforms and applications I&apos;ve worked on
              across the full stack.
            </p>
          </div>
        </motion.div>

        {/* PROJECT LIST */}
        <div
          ref={projectListRef}
          className={`border-t ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          {projects.map((project, index) => {
            const isActive = activeProject === index;

            return (
              <motion.button
                type="button"
                key={project.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                onMouseEnter={() => setActiveProject(index)}
                onFocus={() => setActiveProject(index)}
                onClick={() => setActiveProject(index)}
                data-project-index={index}
                aria-expanded={isActive}
                aria-controls={`project-details-${index}`}
                className={`group w-full cursor-pointer border-b bg-transparent text-left transition-all duration-500 hover:ring-1 hover:ring-inset hover:ring-indigo-300/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-300 ${
                  isActive
                    ? isLight
                      ? "bg-gradient-to-r from-indigo-50 to-white ring-1 ring-inset ring-indigo-200/80"
                      : "bg-gradient-to-r from-indigo-500/[0.14] to-cyan-400/[0.04] ring-1 ring-inset ring-indigo-300/20"
                    : "hover:bg-white/[0.025]"
                } ${
                  isLight ? "border-black/10" : "border-white/[0.08]"
                }`}
              >
                <div className="grid gap-8 px-4 py-12 sm:px-6 md:grid-cols-[70px_1fr_auto] md:items-start md:px-8 md:py-16">
                  {/* NUMBER */}
                  <div
                    className={`text-xs tracking-[0.2em] transition-colors duration-300 ${
                      isActive
                        ? isLight
                          ? "text-neutral-950"
                          : "text-white"
                        : isLight
                          ? "text-neutral-500"
                          : "text-neutral-300"
                    }`}
                  >
                    {project.number}
                  </div>

                  {/* CONTENT */}
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                      <h3
                        className={`text-3xl font-medium tracking-[-0.035em] transition-transform duration-500 md:text-5xl ${
                          isActive ? "md:translate-x-2" : ""
                        } ${isLight ? "text-neutral-950" : "text-white"}`}
                      >
                        {project.title}
                      </h3>

                      <span
                        className={`text-sm transition-colors duration-300 ${
                          isLight ? "text-neutral-600" : "text-neutral-300"
                        }`}
                      >
                        {project.subtitle}
                      </span>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                        marginTop: isActive ? 24 : 0,
                      }}
                      id={`project-details-${index}`}
                      className="overflow-hidden"
                    >
                      <p
                        className={`max-w-2xl text-sm leading-7 md:text-base ${
                          isLight ? "text-neutral-700" : "text-neutral-300"
                        }`}
                      >
                        {project.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2.5">
                        {project.technologies.map((technology) => (
                          <motion.span
                            key={technology}
                            whileHover={{ y: -3, scale: 1.04 }}
                            transition={{ type: "spring", stiffness: 350, damping: 22 }}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                              isLight
                                ? "border-indigo-200 bg-indigo-50 text-neutral-700 hover:border-indigo-400 hover:bg-indigo-100 hover:text-indigo-950"
                                : "border-indigo-200/20 bg-indigo-300/[0.08] text-neutral-200 hover:border-indigo-200/50 hover:bg-indigo-300/[0.18] hover:text-white"
                            }`}
                          >
                            {technology}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* ARROW */}
                  <motion.div
                    animate={{
                      x: isActive ? 4 : 0,
                      y: isActive ? -4 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? isLight
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-indigo-300/30 bg-indigo-300 text-indigo-950"
                        : isLight
                          ? "border-black/10 text-neutral-400"
                          : "border-white/10 text-neutral-300"
                    }`}
                  >
                    <ArrowUpRight size={17} strokeWidth={1.4} />
                  </motion.div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* FOOTNOTE */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          className="flex items-center justify-between pt-8"
        >
          <span
            className={`text-xs uppercase tracking-[0.2em] ${
              isLight ? "text-neutral-600" : "text-neutral-300"
            }`}
          >
            04 projects
          </span>

          <span
            className={`text-xs uppercase tracking-[0.2em] ${
              isLight ? "text-neutral-600" : "text-neutral-300"
            }`}
          >
            Full stack / 2025 — Present
          </span>
        </motion.div>
      </div>
    </section>
  );
}
