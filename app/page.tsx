"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

import TypingText from "@/components/TypingText";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/* =========================================================
   PARTICLES
========================================================= */

const particles = [
  { left: "8%", top: "18%", size: 2, delay: 0 },
  { left: "18%", top: "72%", size: 3, delay: 1 },
  { left: "28%", top: "32%", size: 2, delay: 2 },
  { left: "42%", top: "15%", size: 2, delay: 0.5 },
  { left: "56%", top: "68%", size: 3, delay: 1.5 },
  { left: "67%", top: "25%", size: 2, delay: 2.5 },
  { left: "78%", top: "55%", size: 3, delay: 1 },
  { left: "89%", top: "20%", size: 2, delay: 0.8 },
  { left: "92%", top: "78%", size: 2, delay: 2 },
];

/* =========================================================
   CUSTOM CURSOR
========================================================= */

function CustomCursor({ isLight }: { isLight: boolean }) {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, {
    stiffness: 500,
    damping: 35,
    mass: 0.15,
  });

  const ringY = useSpring(mouseY, {
    stiffness: 500,
    damping: 35,
    mass: 0.15,
  });

  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    document.body.classList.add("custom-cursor");

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      /* Make cursor visible */
      setIsVisible(true);

      /* Update global spotlight position */
      document.documentElement.style.setProperty(
        "--cursor-x",
        `${event.clientX}px`,
      );

      document.documentElement.style.setProperty(
        "--cursor-y",
        `${event.clientY}px`,
      );
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        setIsVisible(false);
      }
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;

      if (!target) return;

      const interactive = target.closest("a, button, input, textarea, select");

      setIsHovering(Boolean(interactive));
    };

    /* Initial spotlight position outside viewport */
    document.documentElement.style.setProperty("--cursor-x", "-500px");

    document.documentElement.style.setProperty("--cursor-y", "-500px");

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("custom-cursor");

      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* =====================================================
          OUTER RING
      ===================================================== */}

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.35 : 1,
        }}
        transition={{
          scale: {
            duration: 0.25,
            ease: "easeOut",
          },
          opacity: {
            duration: 0.15,
          },
        }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border ${
            isLight ? "border-black/30" : "border-white/35"
          }`}
          style={{
            width: isHovering ? 38 : 28,
            height: isHovering ? 38 : 28,
          }}
        />
      </motion.div>

      {/* =====================================================
          CENTER DOT
      ===================================================== */}

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[10000]"
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 0.7 : 1,
        }}
        transition={{
          duration: 0.2,
        }}
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full ${
            isLight ? "bg-black" : "bg-white"
          }`}
          style={{
            width: 4,
            height: 4,
          }}
        />
      </motion.div>
    </>
  );
}

/* =========================================================
   GLOBAL BACKGROUND
========================================================= */

function Background({ isLight }: { isLight: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* =====================================================
          BASE
      ===================================================== */}

      <div
        className={`absolute inset-0 transition-colors duration-1000 ${
          isLight ? "bg-[#f4f6ff]" : "bg-[#0b1020]"
        }`}
      />

      {/* =====================================================
          AMBIENT PURPLE
      ===================================================== */}

      <motion.div
        className={`absolute -left-[15%] -top-[15%] h-[650px] w-[650px] rounded-full blur-[180px] ${
            isLight ? "bg-indigo-300/[0.16]" : "bg-indigo-500/[0.12]"
        }`}
        animate={{
          x: [0, 120, 50, -40, 0],
          y: [0, 70, 130, 50, 0],
          scale: [1, 1.08, 1.15, 1.05, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          AMBIENT BLUE
      ===================================================== */}

      <motion.div
        className={`absolute -right-[18%] top-[8%] h-[620px] w-[620px] rounded-full blur-[190px] ${
            isLight ? "bg-sky-300/[0.14]" : "bg-sky-500/[0.09]"
        }`}
        animate={{
          x: [0, -100, -150, -70, 0],
          y: [0, 80, 30, -50, 0],
          scale: [1, 1.08, 1.14, 1.05, 1],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          AMBIENT PURPLE / BOTTOM
      ===================================================== */}

      <motion.div
        className={`absolute -bottom-[25%] left-[8%] h-[600px] w-[600px] rounded-full blur-[190px] ${
            isLight ? "bg-violet-300/[0.12]" : "bg-violet-500/[0.08]"
        }`}
        animate={{
          x: [0, 100, 150, 60, 0],
          y: [0, -80, -30, 50, 0],
          scale: [1, 1.1, 1.16, 1.05, 1],
        }}
        transition={{
          duration: 42,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          AMBIENT CYAN
      ===================================================== */}

      <motion.div
        className={`absolute -bottom-[20%] -right-[10%] h-[520px] w-[520px] rounded-full blur-[180px] ${
            isLight ? "bg-cyan-300/[0.10]" : "bg-cyan-500/[0.06]"
        }`}
        animate={{
          x: [0, -100, -40, -120, 0],
          y: [0, -50, -110, -40, 0],
          scale: [1, 1.08, 1.14, 1.05, 1],
        }}
        transition={{
          duration: 36,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* =====================================================
          CURSOR SPOTLIGHT

          IMPORTANT:
          This does NOT create another grid.

          It only changes the background around the cursor.
      ===================================================== */}

      <div
        className="absolute inset-0"
        style={{
          background: isLight
            ? `
              radial-gradient(
                circle 240px at var(--cursor-x) var(--cursor-y),
                rgba(0,0,0,0.035) 0%,
                rgba(0,0,0,0.018) 38%,
                transparent 75%
              )
            `
            : `
              radial-gradient(
                circle 240px at var(--cursor-x) var(--cursor-y),
                rgba(255,255,255,0.035) 0%,
                rgba(255,255,255,0.018) 38%,
                transparent 75%
              )
            `,
        }}
      />

      {/* =====================================================
    GLOBAL GRID — SINGLE LINE GRID
===================================================== */}

      <div
        className={`pointer-events-none absolute inset-0 ${
          isLight ? "opacity-[0.035]" : "opacity-[0.025]"
        }`}
        style={{
          backgroundImage: isLight
            ? `
        repeating-linear-gradient(
          to right,
          rgba(0,0,0,0.45) 0,
          rgba(0,0,0,0.45) 1px,
          transparent 1px,
          transparent 72px
        ),
        repeating-linear-gradient(
          to bottom,
          rgba(0,0,0,0.45) 0,
          rgba(0,0,0,0.45) 1px,
          transparent 1px,
          transparent 72px
        )
      `
            : `
        repeating-linear-gradient(
          to right,
          rgba(255,255,255,0.45) 0,
          rgba(255,255,255,0.45) 1px,
          transparent 1px,
          transparent 72px
        ),
        repeating-linear-gradient(
          to bottom,
          rgba(255,255,255,0.45) 0,
          rgba(255,255,255,0.45) 1px,
          transparent 1px,
          transparent 72px
        )
      `,
          backgroundPosition: "0 0",
          backgroundSize: "72px 72px",
        }}
      />

      {/* =====================================================
          SUBTLE PARTICLES
      ===================================================== */}

      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className={`absolute rounded-full ${
            isLight ? "bg-black/15" : "bg-white/20"
          }`}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + particle.delay,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* =====================================================
          CENTER VIGNETTE
      ===================================================== */}

      <div
        className={`absolute inset-0 ${
          isLight
            ? "bg-[radial-gradient(circle_at_center,transparent_15%,rgba(246,246,244,0.70)_100%)]"
            : "bg-[radial-gradient(circle_at_center,transparent_15%,rgba(5,5,5,0.72)_100%)]"
        }`}
      />
    </div>
  );
}

/* =========================================================
   NAVBAR
========================================================= */

function Navbar({
  isLight,
  setIsLight,
}: {
  isLight: boolean;
  setIsLight: (value: boolean) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.8,
      }}
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-6 lg:px-12"
    >
      <nav
        className={`relative mx-auto flex h-[58px] max-w-7xl items-center justify-between rounded-full border px-4 shadow-sm backdrop-blur-2xl transition-all duration-500 md:px-5 ${
          isLight
            ? "border-indigo-200/80 bg-white/80 shadow-indigo-950/[0.06]"
            : "border-indigo-300/15 bg-[#11182a]/85 shadow-black/30"
        }`}
      >
        {/* =====================================================
            LOGO
        ===================================================== */}

        <a
          href="#home"
          className={`group flex items-center text-sm font-bold tracking-[0.28em] transition-colors ${
            isLight ? "text-black" : "text-white"
          }`}
        >
          AM
          <span
            className={`transition-colors ${
              isLight
                ? "text-indigo-700 group-hover:text-indigo-900"
                : "text-indigo-300 group-hover:text-indigo-100"
            }`}
          >
            .
          </span>
        </a>

        {/* =====================================================
            DESKTOP NAVIGATION
        ===================================================== */}

        <div
          className={`hidden items-center gap-1 rounded-full border p-1 md:flex ${
            isLight
              ? "border-indigo-200/70 bg-indigo-50/70"
              : "border-indigo-300/10 bg-white/[0.04]"
          }`}
        >
          <a
            href="#home"
            className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
              isLight
                ? "text-neutral-700 hover:bg-indigo-500/[0.08] hover:text-indigo-950"
                : "text-neutral-300 hover:bg-indigo-400/[0.12] hover:text-white"
            }`}
          >
            Home
          </a>

          <a
            href="#about"
            className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
              isLight
                ? "text-neutral-700 hover:bg-indigo-500/[0.08] hover:text-indigo-950"
                : "text-neutral-300 hover:bg-indigo-400/[0.12] hover:text-white"
            }`}
          >
            About
          </a>

          <a
            href="#projects"
            className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
              isLight
                ? "text-neutral-700 hover:bg-indigo-500/[0.08] hover:text-indigo-950"
                : "text-neutral-300 hover:bg-indigo-400/[0.12] hover:text-white"
            }`}
          >
            Projects
          </a>

          <a
            href="#experience"
            className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
              isLight
                ? "text-neutral-700 hover:bg-indigo-500/[0.08] hover:text-indigo-950"
                : "text-neutral-300 hover:bg-indigo-400/[0.12] hover:text-white"
            }`}
          >
            Experience
          </a>

          <a
            href="#contact"
            className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
              isLight
                ? "text-neutral-700 hover:bg-indigo-500/[0.08] hover:text-indigo-950"
                : "text-neutral-300 hover:bg-indigo-400/[0.12] hover:text-white"
            }`}
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
            isLight
              ? "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50"
              : "border-indigo-300/20 bg-indigo-400/[0.08] text-indigo-200 hover:bg-indigo-400/[0.14]"
          }`}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* =====================================================
            THEME BUTTON
        ===================================================== */}

        <button
          type="button"
          aria-label="Toggle theme"
          onClick={() => setIsLight(!isLight)}
          className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 ${
            isLight
              ? "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50"
              : "border-indigo-300/20 bg-indigo-400/[0.08] text-indigo-200 hover:bg-indigo-400/[0.14]"
          }`}
        >
          <motion.div
            key={isLight ? "sun" : "moon"}
            initial={{
              rotate: -45,
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              rotate: 0,
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.25,
            }}
          >
            {isLight ? <Sun size={18} /> : <Moon size={18} />}
          </motion.div>
        </button>

        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className={`absolute left-0 right-0 top-full mt-3 rounded-2xl border p-2 shadow-xl backdrop-blur-2xl md:hidden ${
              isLight
                ? "border-indigo-200 bg-white/95 shadow-indigo-950/10"
                : "border-indigo-300/15 bg-[#11182a]/95 shadow-black/30"
            }`}
          >
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isLight
                    ? "text-neutral-700 hover:bg-indigo-50 hover:text-indigo-950"
                    : "text-neutral-200 hover:bg-indigo-400/10 hover:text-white"
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </motion.header>
  );
}

/* =========================================================
   HOME
========================================================= */

export default function Home() {
  const [isLight, setIsLight] = useState(false);

  return (
    <main
      id="home"
      className={`relative min-h-screen overflow-hidden transition-colors duration-700 ${
        isLight ? "bg-[#f4f6ff] text-neutral-950" : "bg-[#0b1020] text-white"
      }`}
    >
      {/* =====================================================
          GLOBAL BACKGROUND
      ===================================================== */}

      <Background isLight={isLight} />

      {/* =====================================================
          FIXED NAVBAR
      ===================================================== */}

      <Navbar isLight={isLight} setIsLight={setIsLight} />

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative z-10">
        {/* ===================================================
            HERO
        =================================================== */}

        <section
          id="hero"
          className="relative flex min-h-screen items-center justify-center overflow-hidden"
        >
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pb-12 pt-32 text-center md:pt-40">
            {/* ===================================================
                AVAILABILITY
            =================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="mb-8 flex items-center gap-3"
            >
              <motion.span
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [1, 0.65, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-2 w-2 rounded-full bg-emerald-400"
              />

              <span
                className={`text-[10px] font-medium uppercase tracking-[0.3em] md:text-xs ${
                  isLight ? "text-indigo-800" : "text-indigo-200"
                }`}
              >
                Available for opportunities
              </span>
            </motion.div>

            {/* ===================================================
                INTRO
            =================================================== */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 0.5,
              }}
              className={`mb-5 text-xs font-medium uppercase tracking-[0.4em] md:text-sm ${
                isLight ? "text-neutral-700" : "text-neutral-300"
              }`}
            >
              <TypingText text="HELLO, I'M" speed={75} delay={500} />
            </motion.div>

            {/* ===================================================
                NAME
            =================================================== */}

            <h1
              className={`text-[clamp(4rem,11vw,9rem)] font-semibold leading-[0.85] tracking-[-0.075em] ${
                isLight ? "text-black" : "text-white"
              }`}
            >
              <TypingText
                text="Akshay"
                speed={120}
                delay={1400}
                cursor={false}
              />

              <span className={isLight ? "text-indigo-500" : "text-indigo-300"}>
                .
              </span>
            </h1>

            {/* ===================================================
                ROLE
            =================================================== */}

            <div
              className={`mt-7 text-base font-medium tracking-[0.16em] md:text-2xl ${
                isLight ? "text-black/65" : "text-white/65"
              }`}
            >
              <TypingText text="FULL STACK DEVELOPER" speed={65} delay={2400} />
            </div>

            {/* ===================================================
                DESCRIPTION
            =================================================== */}

            <div
              className={`mt-7 min-h-14 max-w-2xl text-sm leading-7 md:min-h-16 md:text-lg ${
                isLight ? "text-neutral-700" : "text-neutral-300"
              }`}
            >
              <TypingText
                text="I build scalable, performant and thoughtfully designed digital experiences — from polished interfaces to robust backend systems."
                speed={25}
                delay={3800}
              />
            </div>

            {/* ===================================================
                BUTTONS
            =================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.85,
              }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              {/* About */}

              <a
                href="#about"
                className={`group flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-300 hover:scale-[1.03] ${
                  isLight
                    ? "bg-black text-white hover:shadow-xl hover:shadow-black/10"
                    : "bg-white text-black"
                }`}
              >
                Explore
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              {/* Contact */}

              <a
                href="#contact"
                className={`flex items-center justify-center rounded-full border px-7 py-3.5 text-sm font-medium backdrop-blur-md transition-all duration-300 ${
                  isLight
                ? "border-indigo-200 bg-white/70 text-indigo-800 hover:border-indigo-300 hover:bg-indigo-50"
                : "border-indigo-300/20 bg-indigo-400/[0.06] text-indigo-100 hover:border-indigo-300/40 hover:bg-indigo-400/[0.12] hover:text-white"
                }`}
              >
                Let&apos;s talk
              </a>
            </motion.div>

            {/* ===================================================
                SCROLL INDICATOR
            =================================================== */}

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                duration: 1,
                delay: 1.3,
              }}
              className={`mt-20 flex flex-col items-center gap-3 md:mt-24 ${
                isLight ? "text-neutral-600" : "text-neutral-300"
              }`}
            >
              <span className="text-[10px] uppercase tracking-[0.35em]">
                Scroll to explore
              </span>

              <motion.div
                animate={{
                  y: [0, 6, 0],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown size={15} />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===================================================
            SECTIONS
        =================================================== */}

        <About isLight={isLight} />

        <Projects isLight={isLight} />

        <Experience isLight={isLight} />

        <Contact isLight={isLight} />

        <Footer isLight={isLight} />
      </div>

      {/* =====================================================
          CUSTOM CURSOR
      ===================================================== */}

      <CustomCursor isLight={isLight} />
    </main>
  );
}
