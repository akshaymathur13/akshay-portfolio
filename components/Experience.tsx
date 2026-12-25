"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
} from "lucide-react";

const experience = {
  year: "2025",
  period: "06/2025 — Present",
  role: "Software Engineer – Full Stack (MERN)",
  company: "Sileo Technologies Pvt. Ltd.",
  location: "Lucknow, UP",
  description:
    "Developed enterprise-grade web applications using React.js, Next.js, Node.js, Express.js, TypeScript, and PostgreSQL in an Agile development environment.",
  highlights: [
    "Built the Logging Module of the UPFC ERP system from scratch as an independent micro-frontend and microservice, delivering scalable and maintainable business solutions.",
    "Designed and implemented secure RESTful APIs, master management modules, reusable form components, and complex CRUD workflows with server-side validation and optimized database operations.",
    "Developed responsive user interfaces featuring dynamic forms, data tables, search, filtering, pagination, PDF generation, and role-based access control (RBAC).",
    "Collaborated with cross-functional teams throughout the software development lifecycle, from requirement analysis and development to testing and production deployment.",
    "Contributed to containerized deployments using Docker and Nginx, ensuring reliable and scalable application delivery.",
  ],
  technologies: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "TypeScript",
    "PostgreSQL",
    "Docker",
    "Nginx",
  ],
};

const highlightContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const highlightItem = {
  hidden: {
    opacity: 0,
    x: -18,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Experience({ isLight }: { isLight: boolean }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 70,
    damping: 25,
    mass: 0.5,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 70,
    damping: 25,
    mass: 0.5,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();

    if (!rect) return;

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 md:px-10 md:py-36 lg:px-16 lg:py-40 ${
        isLight ? "text-neutral-950" : "text-white"
      }`}
    >
      {/* =====================================================
          AMBIENT BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Mouse-following ambient glow */}
        <motion.div
          className={`absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] ${
            isLight ? "bg-emerald-300/[0.06]" : "bg-emerald-400/[0.025]"
          }`}
          style={{
            x: smoothX,
            y: smoothY,
          }}
        />

        {/* Slow ambient glow */}
        <motion.div
          className={`absolute -right-[12%] top-[20%] h-[560px] w-[560px] rounded-full blur-[180px] ${
            isLight ? "bg-blue-300/[0.06]" : "bg-blue-500/[0.025]"
          }`}
          animate={{
            x: [0, -80, -30, -100, 0],
            y: [0, 60, 110, 40, 0],
            scale: [1, 1.08, 1.15, 1.05, 1],
          }}
          transition={{
            duration: 38,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className={`absolute -left-[18%] bottom-[5%] h-[500px] w-[500px] rounded-full blur-[180px] ${
            isLight ? "bg-violet-300/[0.045]" : "bg-violet-500/[0.02]"
          }`}
          animate={{
            x: [0, 80, 40, 120, 0],
            y: [0, -60, -20, -90, 0],
            scale: [1, 1.07, 1.12, 1.04, 1],
          }}
          transition={{
            duration: 42,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Vignette */}
        <div
          className={`absolute inset-0 ${
            isLight
              ? "bg-[radial-gradient(circle_at_center,transparent_30%,rgba(250,250,250,0.55)_100%)]"
              : "bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.5)_100%)]"
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-24"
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

            <span>03 / Experience</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">
            <h2
              className={`max-w-5xl text-[clamp(3.25rem,11vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em] md:text-8xl lg:text-[8rem] ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              Building through
              <br />
              <span
                className={isLight ? "text-indigo-500" : "text-indigo-300"}
              >
                real-world work.
              </span>
            </h2>

            <p
              className={`max-w-sm text-sm leading-7 md:text-base ${
                isLight ? "text-neutral-700" : "text-neutral-300"
              }`}
            >
              Turning requirements into production-ready systems, interfaces,
              APIs and infrastructure.
            </p>
          </div>
        </motion.div>

        {/* =====================================================
            EXPERIENCE TIMELINE
        ===================================================== */}

        <div className="relative">
          {/* Timeline line */}
          <div
            className={`absolute bottom-0 left-[6px] top-0 w-px lg:left-[170px] ${
              isLight ? "bg-black/10" : "bg-white/[0.08]"
            }`}
          />

          {/* Timeline progress */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 1.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-[6px] top-0 w-px bg-emerald-400/40 lg:left-[170px]"
          />

          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative grid gap-10 pl-10 lg:grid-cols-[120px_1fr] lg:gap-20 lg:pl-[210px]"
          >
            {/* =================================================
                TIMELINE DOT
            ================================================= */}

            <div className="absolute left-0 top-1.5 lg:left-[164px]">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 15,
                }}
                className={`relative flex h-[13px] w-[13px] items-center justify-center rounded-full border ${
                  isLight
                    ? "border-emerald-500/30 bg-white"
                    : "border-emerald-400/30 bg-[#0b1020]"
                }`}
              >
                <motion.span
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [1, 0.35, 1],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                />

                <motion.span
                  animate={{
                    scale: [1, 1.6, 1],
                    opacity: [0.15, 0, 0.15],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-full bg-emerald-400"
                />
              </motion.div>
            </div>

            {/* =================================================
                YEAR
            ================================================= */}

            <div>
              <span
                className={`text-4xl font-medium tracking-[-0.05em] md:text-5xl ${
                  isLight ? "text-neutral-800" : "text-white/90"
                }`}
              >
                {experience.year}
              </span>

              <p
                className={`mt-2 text-[10px] uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Present
              </p>
            </div>

            {/* =================================================
                MAIN EXPERIENCE
            ================================================= */}

            <div className="pb-10 md:pb-20">
              {/* META */}
              <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3">
                <div
                  className={`flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                >
                  <CalendarDays size={13} strokeWidth={1.5} />
                  {experience.period}
                </div>

                <div
                  className={`flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                >
                  <MapPin size={13} strokeWidth={1.5} />
                  {experience.location}
                </div>
              </div>

              {/* ROLE HEADER */}
              <div
                className={`border-b pb-10 ${
                  isLight ? "border-black/10" : "border-white/[0.08]"
                }`}
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div
                      className={`mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.2em] ${
                        isLight ? "text-neutral-600" : "text-neutral-300"
                      }`}
                    >
                      <BriefcaseBusiness size={14} strokeWidth={1.5} />

                      <span>Full Stack / MERN</span>
                    </div>

                    <h3
                      className={`max-w-4xl text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl ${
                        isLight ? "text-neutral-950" : "text-white"
                      }`}
                    >
                      {experience.role}
                    </h3>

                    <p
                      className={`mt-4 text-base md:text-lg ${
                        isLight ? "text-neutral-700" : "text-neutral-300"
                      }`}
                    >
                      {experience.company}
                    </p>
                  </div>

                  <motion.div
                    whileHover={{
                      x: 5,
                      y: -5,
                      rotate: 4,
                    }}
                    transition={{ duration: 0.3 }}
                    className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border md:flex ${
                      isLight
                        ? "border-black/10 text-neutral-400"
                        : "border-white/10 text-neutral-300"
                    }`}
                  >
                    <ArrowUpRight size={19} strokeWidth={1.3} />
                  </motion.div>
                </div>

                {/* Description */}
                <p
                  className={`mt-8 max-w-3xl text-sm leading-8 md:text-base ${
                    isLight ? "text-neutral-700" : "text-neutral-300"
                  }`}
                >
                  {experience.description}
                </p>
              </div>

              {/* =================================================
                  HIGHLIGHTS
              ================================================= */}

              <motion.div
                variants={highlightContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                className="mt-10"
              >
                <div
                  className={`mb-6 text-[10px] uppercase tracking-[0.25em] ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                >
                  What I worked on
                </div>

                <div>
                  {experience.highlights.map((highlight, index) => {
                    const active = activeHighlight === index;

                    return (
                      <motion.div
                        key={highlight}
                        variants={highlightItem}
                        onMouseEnter={() => setActiveHighlight(index)}
                        onMouseLeave={() => setActiveHighlight(null)}
                        onTouchStart={() => setActiveHighlight(index)}
                        onClick={() => setActiveHighlight(index)}
                        tabIndex={0}
                        whileHover={{ x: 4 }}
                        className={`group/highlight relative border-b px-3 py-6 transition-all duration-300 hover:bg-indigo-300/[0.09] focus-visible:bg-indigo-300/[0.1] ${
                          isLight
                            ? "border-black/[0.07]"
                            : "border-white/[0.06]"
                        }`}
                      >
                        <div className="flex gap-5 md:gap-8">
                          {/* Number */}
                          <span
                            className={`pt-1 text-[10px] tracking-[0.15em] transition-colors duration-300 ${
                              active
                                ? isLight
                                  ? "text-neutral-950"
                                  : "text-white"
                                : isLight
                                  ? "text-neutral-300"
                                  : "text-neutral-200"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          {/* Bullet */}
                          <div className="relative mt-2 shrink-0">
                            <motion.span
                              animate={{
                                scale: active ? 1.5 : 1,
                              }}
                              transition={{
                                duration: 0.25,
                              }}
                              className={`block h-1.5 w-1.5 rounded-full ${
                                index === 0
                                  ? "bg-emerald-400"
                                  : isLight
                                    ? "bg-black/20"
                                    : "bg-white/20"
                              }`}
                            />
                          </div>

                          {/* Text */}
                          <motion.p
                            animate={{
                              x: active ? 5 : 0,
                            }}
                            transition={{
                              duration: 0.25,
                            }}
                            className={`max-w-4xl text-sm leading-7 md:text-[15px] md:leading-8 ${
                              active
                                ? isLight
                                  ? "text-neutral-800"
                                  : "text-white"
                                : isLight
                                  ? "text-neutral-500"
                                  : "text-neutral-200"
                            }`}
                          >
                            {highlight}
                          </motion.p>

                          {/* Arrow */}
                          <motion.div
                            animate={{
                              opacity: active ? 1 : 0,
                              x: active ? 0 : -5,
                            }}
                            className={`ml-auto hidden shrink-0 pt-1 md:block ${
                              isLight ? "text-neutral-950" : "text-white"
                            }`}
                          >
                            <ArrowUpRight size={16} strokeWidth={1.3} />
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* =================================================
                  TECHNOLOGIES
              ================================================= */}

              <div className="mt-12">
                <div
                  className={`mb-5 text-[10px] uppercase tracking-[0.25em] ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                >
                  Technologies
                </div>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((technology, index) => (
                    <motion.span
                      key={technology}
                      initial={{
                        opacity: 0,
                        y: 8,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.05,
                      }}
                      whileHover={{
                        y: -3,
                        scale: 1.03,
                      }}
                      className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.08em] transition-all duration-300 ${
                        isLight
                          ? "border-black/10 bg-black/[0.015] text-neutral-500 hover:border-black/20 hover:bg-black/[0.04] hover:text-neutral-950"
                          : "border-white/[0.12] bg-white/[0.04] text-neutral-300 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      {technology}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* =====================================================
            BOTTOM STATEMENT
        ===================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`border-t pt-10 ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span
                className={`h-2 w-2 rounded-full ${
                  isLight ? "bg-emerald-500" : "bg-emerald-400"
                }`}
              />

              <span
                className={`text-xs uppercase tracking-[0.2em] ${
                  isLight ? "text-neutral-700" : "text-neutral-300"
                }`}
              >
                Currently building in production
              </span>
            </div>

            <span
              className={`text-xs uppercase tracking-[0.2em] ${
                isLight ? "text-neutral-600" : "text-neutral-300"
              }`}
            >
              Lucknow, UP
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
