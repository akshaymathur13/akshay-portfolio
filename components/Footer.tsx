"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

type FooterProps = {
  isLight: boolean;
};

const email = "akshaymathur2003@gmail.com";
const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL;
const linkedInUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL;

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Footer({ isLight }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className={`relative overflow-hidden border-t transition-colors duration-700 ${
        isLight ? "border-black/[0.08]" : "border-white/[0.08]"
      }`}
    >
      {/* =====================================================
          AMBIENT BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className={`absolute -bottom-48 left-[15%] h-[500px] w-[500px] rounded-full blur-[180px] ${
            isLight ? "bg-violet-300/[0.035]" : "bg-violet-500/[0.018]"
          }`}
          animate={{
            x: [0, 80, 30, -30, 0],
            y: [0, -50, -90, -30, 0],
            scale: [1, 1.08, 1.12, 1.05, 1],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className={`absolute -bottom-60 right-[5%] h-[450px] w-[450px] rounded-full blur-[180px] ${
            isLight ? "bg-blue-300/[0.03]" : "bg-blue-500/[0.015]"
          }`}
          animate={{
            x: [0, -60, -20, -80, 0],
            y: [0, -40, -80, -20, 0],
            scale: [1, 1.07, 1.1, 1.04, 1],
          }}
          transition={{
            duration: 44,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div
          className={`absolute inset-0 ${
            isLight
              ? "bg-[radial-gradient(circle_at_center,transparent_30%,rgba(246,246,244,0.35)_100%)]"
              : "bg-[radial-gradient(circle_at_center,transparent_30%,rgba(5,5,5,0.35)_100%)]"
          }`}
        />
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 md:px-10 md:py-28 lg:px-16">
        {/* ===================================================
            LARGE CLOSING STATEMENT
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            className={`mb-8 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] ${
              isLight ? "text-neutral-600" : "text-neutral-300"
            }`}
          >
            <span
              className={`h-px w-10 ${
                isLight ? "bg-neutral-300" : "bg-white/15"
              }`}
            />

            <span>05 / End</span>
          </div>

          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <h2
              className={`max-w-5xl text-[clamp(2.75rem,9vw,7rem)] font-medium leading-[0.9] tracking-[-0.055em] md:text-7xl lg:text-[7rem] ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              Thanks for
              <br />
              <span
                className={isLight ? "text-indigo-500" : "text-indigo-300"}
              >
                stopping by.
              </span>
            </h2>

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{
                y: -6,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className={`group flex h-16 w-16 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                isLight
                  ? "border-black/10 text-neutral-500 hover:border-black/20 hover:text-neutral-950"
                  : "border-white/10 text-neutral-300 hover:border-white/20 hover:text-white"
              }`}
              aria-label="Back to top"
            >
              <ArrowUp
                size={19}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </motion.button>
          </div>
        </motion.div>

        {/* ===================================================
            MAIN FOOTER GRID
        =================================================== */}

        <div
          className={`mt-20 border-t ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="grid gap-14 py-12 md:grid-cols-12 md:gap-8 md:py-16">
            {/* =================================================
                BRAND
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.6,
              }}
              className="md:col-span-5"
            >
              <a
                href="#home"
                className={`inline-flex items-center text-xl font-bold tracking-[0.3em] transition-opacity hover:opacity-60 ${
                  isLight ? "text-neutral-950" : "text-white"
                }`}
              >
                AM
                <span className="opacity-30">.</span>
              </a>

              <p
                className={`mt-6 max-w-md text-sm leading-7 ${
                  isLight ? "text-neutral-700" : "text-neutral-300"
                }`}
              >
                Software Engineer – Full Stack building scalable, reliable and
                thoughtfully designed digital experiences.
              </p>

              <a
                href={`mailto:${email}`}
                className={`group mt-7 inline-flex max-w-full items-center gap-2 break-all text-sm font-medium ${
                  isLight ? "text-neutral-900" : "text-white"
                }`}
              >
                {email}

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>

            {/* =================================================
                NAVIGATION
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="md:col-span-3"
            >
              <p
                className={`text-[10px] uppercase tracking-[0.3em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Navigation
              </p>

              <div className="mt-6 flex flex-col items-start gap-4">
                {navigation.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className={`group flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${
                      isLight
                        ? "text-neutral-500 hover:text-neutral-950"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    <span>{label}</span>

                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.4}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* =================================================
                CONNECT
            ================================================= */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="md:col-span-4"
            >
              <p
                className={`text-[10px] uppercase tracking-[0.3em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Connect
              </p>

              <div className="mt-6 flex gap-3">
                {/* GitHub */}
                {githubUrl && (
                  <motion.a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    whileHover={{
                      y: -4,
                      rotate: -3,
                    }}
                    whileTap={{
                      scale: 0.94,
                    }}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isLight
                        ? "border-black/10 text-neutral-500 hover:border-black/20 hover:bg-black/[0.03] hover:text-neutral-950"
                        : "border-white/10 text-neutral-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <FaGithub className="h-[18px] w-[18px]" />
                  </motion.a>
                )}

                {/* LinkedIn */}
                {linkedInUrl && (
                  <motion.a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    whileHover={{
                      y: -4,
                      rotate: 3,
                    }}
                    whileTap={{
                      scale: 0.94,
                    }}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                      isLight
                        ? "border-black/10 text-neutral-500 hover:border-black/20 hover:bg-black/[0.03] hover:text-neutral-950"
                        : "border-white/10 text-neutral-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    <FaLinkedinIn className="h-[17px] w-[17px]" />
                  </motion.a>
                )}
              </div>

              <div className="mt-7 flex items-center gap-3">
                <motion.span
                  animate={{
                    scale: [1, 1.25, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`h-2 w-2 rounded-full ${
                    isLight ? "bg-emerald-500" : "bg-emerald-400"
                  }`}
                />

                <span
                  className={`text-[10px] uppercase tracking-[0.2em] ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                >
                  Open to opportunities
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ===================================================
            BOTTOM BAR
        =================================================== */}

        <div
          className={`border-t pt-7 ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p
              className={`text-[10px] uppercase tracking-[0.16em] ${
                isLight ? "text-neutral-600" : "text-neutral-300"
              }`}
            >
              © {currentYear} Akshay Mathur
            </p>

            <p
              className={`text-[10px] uppercase tracking-[0.16em] ${
                isLight ? "text-indigo-500" : "text-indigo-300"
              }`}
            >
              Designed &amp; built with Next.js
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className={`group flex items-center gap-3 text-[10px] uppercase tracking-[0.16em] transition-colors ${
                isLight
                  ? "text-neutral-400 hover:text-neutral-950"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              Back to top
              <ArrowUp
                size={13}
                strokeWidth={1.3}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
