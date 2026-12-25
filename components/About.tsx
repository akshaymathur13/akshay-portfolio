"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
  Server,
  ShieldCheck,
} from "lucide-react";

type AboutProps = {
  isLight: boolean;
};

/* =========================================================
   DATA
========================================================= */

const technologyStack = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
];

const tools = [
  "Git",
  "GitHub",
  "Postman",
  "npm",
  "VS Code",
  "API Integration",
  "Docker",
  "Nginx",
];

const capabilities = [
  "Enterprise Web Applications",
  "RESTful APIs",
  "Microservices",
  "Micro-frontends",
  "Admin Portals",
  "Responsive Interfaces",
  "CRUD Workflows",
  "PDF Generation",
  "RBAC",
];

const engineering = [
  {
    number: "01",
    title: "Frontend",
    icon: Code2,
    description:
      "Responsive interfaces built around reusable components and modern rendering patterns.",
    items: ["Responsive Interfaces", "Reusable Components", "SSR / SSG"],
  },
  {
    number: "02",
    title: "Backend",
    icon: Server,
    description:
      "Structured APIs and business workflows designed for reliability and maintainability.",
    items: ["RESTful API Design", "CRUD Workflows", "Server-side Validation"],
  },
  {
    number: "03",
    title: "Architecture",
    icon: Layers3,
    description:
      "Distributed application architecture with a focus on scalability and clean boundaries.",
    items: ["Microservices", "Micro-frontends", "Database Optimization"],
  },
  {
    number: "04",
    title: "Security",
    icon: ShieldCheck,
    description:
      "Secure application access using token-based authentication and role-driven permissions.",
    items: ["JWT", "RBAC", "Token-based Authentication"],
  },
];

/* =========================================================
   ANIMATION
========================================================= */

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

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

/* =========================================================
   COMPONENT
========================================================= */

export default function About({ isLight }: AboutProps) {
  const [activeEngineering, setActiveEngineering] = useState(0);

  return (
    <section
      id="about"
      className={`relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 md:px-10 md:py-36 lg:px-16 lg:py-40 ${
        isLight ? "text-neutral-950" : "text-white"
      }`}
    >
      <div className="relative mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          className="mb-16 sm:mb-20 lg:mb-24"
        >
          <div
            className={`mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] ${
              isLight ? "text-neutral-700" : "text-neutral-300"
            }`}
          >
            <span
              className={`h-1px w-10 ${
                isLight ? "bg-neutral-300" : "bg-white/20"
              }`}
            />

            <span>01 / About</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.55fr] lg:items-end">
            <h2
              className={`max-w-5xl text-[clamp(3.25rem,11vw,9rem)] font-medium leading-[0.9] tracking-[-0.055em] md:text-8xl lg:text-[9rem] ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              Building
              <br />
              <span
                className={isLight ? "text-indigo-500" : "text-indigo-300"}
              >
                end-to-end.
              </span>
            </h2>

            <p
              className={`max-w-md text-sm leading-7 md:text-base ${
                isLight ? "text-neutral-700" : "text-neutral-300"
              }`}
            >
              Full-stack engineering focused on building reliable, scalable and
              production-ready digital systems.
            </p>
          </div>
        </motion.div>

        {/* =====================================================
            INTRO
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className={`grid gap-10 border-t py-14 md:grid-cols-[0.22fr_1fr] md:py-20 ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div
            className={`text-xs uppercase tracking-[0.25em] ${
              isLight ? "text-neutral-600" : "text-neutral-300"
            }`}
          >
            About me
          </div>

          <div>
            <h3
              className={`max-w-5xl text-3xl font-medium leading-tight tracking-[-0.035em] md:text-5xl ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              I build enterprise-grade web applications across the full stack.
            </h3>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <p
                className={`max-w-xl text-base leading-8 md:text-lg ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                I’m a Software Engineer – Full Stack (MERN) at Sileo
                Technologies Pvt. Ltd., working with React.js, Next.js, Node.js,
                Express.js, TypeScript, and PostgreSQL to develop
                enterprise-grade web applications.
              </p>

              <p
                className={`max-w-xl text-base leading-8 md:text-lg ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                My work spans responsive interfaces, reusable components, secure
                RESTful APIs, database workflows, role-based access control, PDF
                generation, and production deployments.
              </p>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            CURRENT ROLE
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={reveal}
          className={`border-y ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="group py-12 md:py-16">
            <div className="grid gap-10 md:grid-cols-[0.22fr_1fr_auto] md:items-center">
              <div
                className={`flex items-center gap-3 text-xs uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                <BriefcaseBusiness size={15} strokeWidth={1.5} />

                <span>Currently</span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <h3
                    className={`text-3xl font-medium tracking-[-0.03em] md:text-4xl ${
                      isLight ? "text-neutral-950" : "text-white"
                    }`}
                  >
                    Software Engineer
                  </h3>

                  <span
                    className={`text-sm ${
                      isLight ? "text-neutral-600" : "text-neutral-300"
                    }`}
                  >
                    Full Stack (MERN)
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm ${
                    isLight ? "text-neutral-700" : "text-neutral-300"
                  }`}
                >
                  Sileo Technologies Pvt. Ltd. · Lucknow, UP
                </p>
              </div>

              <div className="flex items-center gap-5 md:text-right">
                <div>
                  <p
                    className={`text-xs uppercase tracking-[0.2em] ${
                      isLight ? "text-neutral-600" : "text-neutral-300"
                    }`}
                  >
                    06/2025 — Present
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isLight ? "bg-green-500" : "bg-green-400"
                      }`}
                    />

                    <span
                      className={`text-xs uppercase tracking-[0.16em] ${
                        isLight ? "text-neutral-700" : "text-neutral-300"
                      }`}
                    >
                      Production
                    </span>
                  </div>
                </div>

                <ArrowUpRight
                  size={20}
                  strokeWidth={1.3}
                  className={`transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            WHAT I BUILD
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="py-24 md:py-32"
        >
          <motion.div variants={reveal} className="mb-12">
            <p
              className={`mb-4 text-xs uppercase tracking-[0.25em] ${
                isLight ? "text-neutral-600" : "text-neutral-300"
              }`}
            >
              What I build
            </p>

            <h3
              className={`text-3xl font-medium tracking-[-0.035em] md:text-5xl ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              Products and systems across the stack.
            </h3>
          </motion.div>

          <motion.div
            variants={stagger}
            className={`flex flex-wrap gap-x-3 gap-y-3 border-t pt-10 ${
              isLight ? "border-black/10" : "border-white/[0.08]"
            }`}
          >
            {capabilities.map((item, index) => (
              <motion.div
                key={item}
                variants={reveal}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.25,
                }}
                className={`group flex cursor-default items-center gap-3 rounded-full border px-5 py-3 transition-all duration-300 ${
                  isLight
                    ? "border-black/10 bg-white/40 text-neutral-600 hover:border-black/25 hover:bg-white hover:text-neutral-950"
                    : "border-white/[0.09] bg-white/[0.025] text-neutral-300 hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <span
                  className={`text-[10px] tracking-[0.15em] ${
                    isLight ? "text-indigo-500" : "text-indigo-300"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span>{item}</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.5}
                  className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* =====================================================
            ENGINEERING
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={reveal}
          className={`border-t ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="grid lg:grid-cols-[0.28fr_1fr]">
            {/* LEFT */}
            <div className="py-12 lg:border-r lg:pr-12">
              <p
                className={`text-xs uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Engineering
              </p>

              <p
                className={`mt-8 max-w-xs text-sm leading-7 ${
                  isLight ? "text-neutral-700" : "text-neutral-300"
                }`}
              >
                The way I approach engineering — from interface design to
                application architecture and security.
              </p>

              <div className="mt-12 hidden lg:block">
                <p
                  className={`text-[7rem] font-medium leading-none tracking-[-0.08em] ${
                    isLight ? "text-neutral-100" : "text-white/[0.035]"
                  }`}
                >
                  04
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:pl-12">
              {engineering.map((item, index) => {
                const Icon = item.icon;
                const active = activeEngineering === index;

                return (
                  <motion.button
                    type="button"
                    key={item.title}
                    onMouseEnter={() => setActiveEngineering(index)}
                    onFocus={() => setActiveEngineering(index)}
                    onClick={() => setActiveEngineering(index)}
                    onViewportEnter={() => setActiveEngineering(index)}
                    viewport={{ amount: 0.5, once: false }}
                    aria-pressed={active}
                    className={`group w-full cursor-pointer border-b bg-transparent px-3 py-8 text-left transition-all duration-300 sm:py-10 md:py-12 ${
                      active
                        ? isLight
                          ? "bg-indigo-50/80"
                          : "bg-indigo-400/[0.07]"
                        : "hover:bg-white/[0.025]"
                    } ${
                      isLight ? "border-black/10" : "border-white/[0.08]"
                    }`}
                  >
                    <div className="grid gap-8 md:grid-cols-[70px_0.75fr_1fr_auto] md:items-start">
                      <span
                        className={`text-xs tracking-[0.2em] transition-colors duration-300 ${
                          active
                            ? isLight
                              ? "text-neutral-950"
                              : "text-white"
                            : isLight
                              ? "text-neutral-500"
                              : "text-neutral-300"
                        }`}
                      >
                        {item.number}
                      </span>

                      <div className="flex items-center gap-4">
                        <motion.div
                          animate={{
                            rotate: active ? 8 : 0,
                            scale: active ? 1.08 : 1,
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon
                            size={19}
                            strokeWidth={1.4}
                            className={
                              active
                                ? isLight
                                  ? "text-neutral-950"
                                  : "text-white"
                                : isLight
                                  ? "text-neutral-500"
                                  : "text-neutral-300"
                            }
                          />
                        </motion.div>

                        <h3
                          className={`text-2xl font-medium tracking-[-0.03em] transition-colors duration-300 md:text-3xl ${
                            active
                              ? isLight
                                ? "text-neutral-950"
                                : "text-white"
                              : isLight
                                ? "text-neutral-500"
                                : "text-neutral-300"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <div>
                        <p
                          className={`mb-5 max-w-md text-sm leading-7 transition-colors duration-300 ${
                            active
                              ? isLight
                                ? "text-neutral-600"
                                : "text-neutral-300"
                              : isLight
                                ? "text-neutral-500"
                                : "text-neutral-300"
                          }`}
                        >
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-x-5 gap-y-2">
                          {item.items.map((skill) => (
                            <span
                              key={skill}
                              className={`text-xs transition-colors duration-300 ${
                                active
                                  ? isLight
                                    ? "text-neutral-700"
                                    : "text-neutral-300"
                                  : isLight
                                    ? "text-neutral-500"
                                    : "text-neutral-300"
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.3}
                        className={`hidden transition-all duration-300 md:block ${
                          active
                            ? "translate-x-1 -translate-y-1 opacity-100"
                            : "opacity-0"
                        } ${isLight ? "text-neutral-950" : "text-white"}`}
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            EDUCATION
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className={`border-b border-t py-24 md:py-32 ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="grid gap-12 md:grid-cols-[0.22fr_1fr]">
            <div>
              <div
                className={`flex items-center gap-3 text-xs uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                <GraduationCap size={15} strokeWidth={1.5} />

                <span>Education</span>
              </div>
            </div>

            <div>
              <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
                {/* Degree + Institute */}
                <div>
                  <p
                    className={`mb-4 text-xs uppercase tracking-[0.2em] ${
                      isLight ? "text-neutral-600" : "text-neutral-300"
                    }`}
                  >
                    B.Tech
                  </p>

                  <h3
                    className={`max-w-2xl text-3xl font-medium tracking-[-0.035em] md:text-5xl ${
                      isLight ? "text-neutral-950" : "text-white"
                    }`}
                  >
                    Information Technology
                  </h3>

                  <p
                    className={`mt-5 max-w-xl text-sm leading-7 md:text-base ${
                      isLight ? "text-neutral-700" : "text-neutral-300"
                    }`}
                  >
                    Babu Banarasi Das Northern India Institute of Technology
                  </p>
                </div>

                {/* Education Metadata */}
                <div
                  className={`flex flex-col gap-5 border-t pt-6 md:min-w-[220px] md:border-l md:border-t-0 md:pl-8 md:pt-0`}
                >
                  <div className="md:text-right">
                    <p
                      className={`text-xs uppercase tracking-[0.18em] ${
                        isLight ? "text-neutral-600" : "text-neutral-300"
                      }`}
                    >
                      Duration
                    </p>

                    <p
                      className={`mt-2 text-sm ${
                        isLight ? "text-neutral-600" : "text-neutral-300"
                      }`}
                    >
                      11/2020 — 07/2024
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p
                      className={`text-xs uppercase tracking-[0.18em] ${
                        isLight ? "text-neutral-600" : "text-neutral-300"
                      }`}
                    >
                      Result
                    </p>

                    <p
                      className={`mt-2 text-2xl font-medium ${
                        isLight ? "text-neutral-950" : "text-white"
                      }`}
                    >
                      CGPA 7.72
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p
                      className={`text-xs uppercase tracking-[0.18em] ${
                        isLight ? "text-neutral-600" : "text-neutral-300"
                      }`}
                    >
                      Location
                    </p>

                    <p
                      className={`mt-2 text-sm ${
                        isLight ? "text-neutral-600" : "text-neutral-300"
                      }`}
                    >
                      Lucknow, UP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            TECHNOLOGY STACK
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="py-24 md:py-32"
        >
          <motion.div
            variants={reveal}
            className="grid gap-10 md:grid-cols-[0.22fr_1fr]"
          >
            <div>
              <p
                className={`text-xs uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Technology
              </p>
            </div>

            <div>
              <h3
                className={`max-w-3xl text-3xl font-medium tracking-[-0.035em] md:text-5xl ${
                  isLight ? "text-neutral-950" : "text-white"
                }`}
              >
                Technologies I work with.
              </h3>

              <div
                className={`mt-12 border-t ${
                  isLight ? "border-black/10" : "border-white/[0.08]"
                }`}
              >
                {technologyStack.map((technology, index) => (
                  <motion.div
                    key={technology}
                    variants={reveal}
                    whileHover={{ x: 6 }}
                    initial="initial"
                    className={`group flex cursor-default items-center justify-between border-b px-2 py-5 transition-colors duration-300 hover:bg-indigo-500/[0.06] sm:px-3 ${
                      isLight ? "border-black/10" : "border-white/[0.08]"
                    }`}
                  >
                    <div className="flex items-center gap-6">
                      <span
                        className={`w-6 text-xs ${
                          isLight ? "text-indigo-500" : "text-indigo-300"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`text-lg transition-transform duration-300 group-hover:translate-x-2 md:text-2xl ${
                          isLight
                            ? "text-neutral-700 group-hover:text-neutral-950"
                            : "text-neutral-200 group-hover:text-white"
                        }`}
                      >
                        {technology}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.3}
                      className={`opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100 ${
                        isLight ? "text-neutral-950" : "text-white"
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* =====================================================
            TOOLS
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          className={`border-t py-16 ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="grid gap-8 md:grid-cols-[0.22fr_1fr] md:items-center">
            <p
              className={`text-xs uppercase tracking-[0.25em] ${
                isLight ? "text-neutral-600" : "text-neutral-300"
              }`}
            >
              Developer tools
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className={`text-sm transition-colors duration-300 ${
                    isLight
                      ? "text-neutral-600 hover:text-neutral-950"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            CLOSING STATEMENT
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          className="pt-20 md:pt-28"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                className={`mb-6 text-xs uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Approach
              </p>

              <h3
                className={`max-w-5xl text-4xl font-light leading-tight tracking-[-0.04em] md:text-6xl ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                From interface to infrastructure,
                <span
                  className={`font-medium ${
                    isLight ? "text-neutral-950" : "text-white"
                  }`}
                >
                  {" "}
                  I build across the stack.
                </span>
              </h3>
            </div>

            <motion.div
              whileHover={{ x: 5, y: -5 }}
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${
                isLight
                  ? "border-black/10 text-neutral-500"
                  : "border-white/10 text-neutral-300"
              }`}
            >
              <ArrowDownRight size={20} strokeWidth={1.3} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
