"use client";

import { FormEvent, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";

type ContactProps = {
  isLight: boolean;
};

const email = "akshaymathur2003@gmail.com";
const phone = "+91 99561 19499";

type CopiedType = "email" | "phone" | null;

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

export default function Contact({ isLight }: ContactProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [copied, setCopied] = useState<CopiedType>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  /* =========================================================
     MOUSE GLOW
  ========================================================= */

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

  /* =========================================================
     COPY
  ========================================================= */

  const copyToClipboard = async (value: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);

      setCopied(type);

      setTimeout(() => {
        setCopied(null);
      }, 2000);
    } catch {
      setCopied(null);
    }
  };

  /* =========================================================
     FORM
  ========================================================= */

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setSubmitError(null);

    const form = event.currentTarget;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? "Your message could not be sent. Please try again.");
      }

      form.reset();
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3500);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Your message could not be sent. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden px-5 py-24 sm:px-6 sm:py-28 md:px-10 md:py-36 lg:px-16 lg:py-40 ${
        isLight ? "text-neutral-950" : "text-white"
      }`}
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Mouse glow */}
        <motion.div
          className={`absolute h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[180px] ${
            isLight ? "bg-violet-300/[0.045]" : "bg-violet-500/[0.02]"
          }`}
          style={{
            x: smoothX,
            y: smoothY,
          }}
        />

        {/* Purple ambient */}
        <motion.div
          className={`absolute -left-[15%] top-[10%] h-[520px] w-[520px] rounded-full blur-[180px] ${
            isLight ? "bg-purple-300/[0.05]" : "bg-purple-500/[0.018]"
          }`}
          animate={{
            x: [0, 70, 20, -40, 0],
            y: [0, 50, 90, 40, 0],
            scale: [1, 1.07, 1.12, 1.04, 1],
          }}
          transition={{
            duration: 38,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Blue ambient */}
        <motion.div
          className={`absolute -bottom-[15%] -right-[10%] h-[500px] w-[500px] rounded-full blur-[180px] ${
            isLight ? "bg-blue-300/[0.04]" : "bg-blue-500/[0.018]"
          }`}
          animate={{
            x: [0, -70, -30, -90, 0],
            y: [0, -50, -90, -30, 0],
            scale: [1, 1.08, 1.13, 1.05, 1],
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
              ? "bg-[radial-gradient(circle_at_center,transparent_35%,rgba(246,246,244,0.45)_100%)]"
              : "bg-[radial-gradient(circle_at_center,transparent_35%,rgba(5,5,5,0.45)_100%)]"
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          variants={reveal}
        >
          <div
            className={`mb-8 flex items-center gap-3 text-xs uppercase tracking-[0.3em] ${
              isLight ? "text-neutral-700" : "text-neutral-300"
            }`}
          >
            <span
              className={`h-px w-10 ${
                isLight ? "bg-neutral-300" : "bg-white/20"
              }`}
            />

            <span>04 / Contact</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.4fr] lg:items-end">
            <h2
              className={`max-w-5xl text-[clamp(3.25rem,11vw,8rem)] font-medium leading-[0.88] tracking-[-0.06em] md:text-8xl lg:text-[8rem] ${
                isLight ? "text-neutral-950" : "text-white"
              }`}
            >
              Let&apos;s build
              <br />
              <span
                className={isLight ? "text-indigo-500" : "text-indigo-300"}
              >
                something.
              </span>
            </h2>

            <p
              className={`max-w-sm text-sm leading-7 md:text-base ${
                isLight ? "text-neutral-700" : "text-neutral-300"
              }`}
            >
              Have an idea, opportunity, or product that needs building?
              Let&apos;s talk.
            </p>
          </div>
        </motion.div>

        {/* =====================================================
            CONTACT DETAILS
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={reveal}
          className={`mt-24 border-y ${
            isLight ? "border-black/10" : "border-white/[0.08]"
          }`}
        >
          {/* EMAIL */}
          <div
            className={`group relative flex flex-col gap-6 border-b py-9 md:flex-row md:items-center md:justify-between md:py-12 ${
              isLight ? "border-black/10" : "border-white/[0.08]"
            }`}
          >
            <div className="flex items-center gap-4">
              <Mail
                size={18}
                strokeWidth={1.4}
                className={isLight ? "text-neutral-600" : "text-neutral-300"}
              />

              <span
                className={`text-xs uppercase tracking-[0.22em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Email
              </span>
            </div>

            <div className="flex items-center gap-4 md:gap-7">
              <a
                href={`mailto:${email}`}
                className={`max-w-full break-all text-lg font-medium tracking-[-0.025em] transition-transform duration-300 group-hover:translate-x-1 md:text-2xl ${
                  isLight ? "text-neutral-900" : "text-white"
                }`}
              >
                {email}
              </a>

              <button
                type="button"
                onClick={() => copyToClipboard(email, "email")}
                aria-label="Copy email"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  copied === "email"
                    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                    : isLight
                      ? "border-black/10 text-neutral-600 hover:border-black/20 hover:text-neutral-950"
                      : "border-white/10 text-neutral-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {copied === "email" ? <Check size={15} /> : <Copy size={15} />}
              </button>

              <ArrowUpRight
                size={19}
                strokeWidth={1.3}
                className={`hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:block ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              />
            </div>
          </div>

          {/* PHONE */}
          <div className="group relative flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between md:py-12">
            <div className="flex items-center gap-4">
              <Phone
                size={18}
                strokeWidth={1.4}
                className={isLight ? "text-neutral-600" : "text-neutral-300"}
              />

              <span
                className={`text-xs uppercase tracking-[0.22em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Phone
              </span>
            </div>

            <div className="flex items-center gap-4 md:gap-7">
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className={`text-lg font-medium tracking-[-0.025em] transition-transform duration-300 group-hover:translate-x-1 md:text-2xl ${
                  isLight ? "text-neutral-900" : "text-white"
                }`}
              >
                {phone}
              </a>

              <button
                type="button"
                onClick={() => copyToClipboard(phone, "phone")}
                aria-label="Copy phone number"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  copied === "phone"
                    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                    : isLight
                      ? "border-black/10 text-neutral-600 hover:border-black/20 hover:text-neutral-950"
                      : "border-white/10 text-neutral-300 hover:border-white/20 hover:text-white"
                }`}
              >
                {copied === "phone" ? <Check size={15} /> : <Copy size={15} />}
              </button>

              <ArrowUpRight
                size={19}
                strokeWidth={1.3}
                className={`hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:block ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              />
            </div>
          </div>
        </motion.div>

        {/* =====================================================
            MESSAGE FORM
        ===================================================== */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          variants={reveal}
          className="mt-28"
        >
          <div className="grid gap-14 lg:grid-cols-[0.35fr_1fr] lg:gap-20">
            {/* LEFT */}
            <div>
              <p
                className={`text-xs uppercase tracking-[0.25em] ${
                  isLight ? "text-neutral-600" : "text-neutral-300"
                }`}
              >
                Send a message
              </p>

              <h3
                className={`mt-6 text-3xl font-medium leading-tight tracking-[-0.04em] md:text-4xl ${
                  isLight ? "text-neutral-950" : "text-white"
                }`}
              >
                Have a project
                <br />
                in mind?
              </h3>

              <p
                className={`mt-6 max-w-xs text-sm leading-7 ${
                  isLight ? "text-neutral-700" : "text-neutral-300"
                }`}
              >
                Tell me what you&apos;re working on and I&apos;ll get back to
                you as soon as possible.
              </p>

              <div className="mt-10 flex items-center gap-3">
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
            </div>

            {/* RIGHT FORM */}
            <form
              onSubmit={handleSubmit}
              className={`border-t ${
                isLight ? "border-black/10" : "border-white/[0.08]"
              }`}
            >
              {/* NAME */}
              <div
                className={`relative border-b py-6 transition-colors duration-300 ${
                  isLight ? "border-black/10" : "border-white/[0.08]"
                }`}
              >
                <label
                  htmlFor="name"
                  className={`mb-3 block text-[10px] uppercase tracking-[0.2em] ${
                    focusedField === "name"
                      ? isLight
                        ? "text-neutral-950"
                        : "text-white"
                      : isLight
                        ? "text-neutral-600"
                        : "text-neutral-300"
                  }`}
                >
                  01 / Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Your name"
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full bg-transparent text-lg outline-none transition-all duration-300 md:text-xl ${
                    isLight
                      ? "text-neutral-950 placeholder:text-neutral-500"
                      : "text-white placeholder:text-neutral-300"
                  }`}
                />

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: focusedField === "name" ? 1 : 0,
                  }}
                  className={`absolute bottom-0 left-0 h-px w-full origin-left ${
                    isLight ? "bg-black" : "bg-white"
                  }`}
                />
              </div>

              {/* EMAIL */}
              <div
                className={`relative border-b py-6 ${
                  isLight ? "border-black/10" : "border-white/[0.08]"
                }`}
              >
                <label
                  htmlFor="contact-email"
                  className={`mb-3 block text-[10px] uppercase tracking-[0.2em] ${
                    focusedField === "email"
                      ? isLight
                        ? "text-neutral-950"
                        : "text-white"
                      : isLight
                        ? "text-neutral-600"
                        : "text-neutral-300"
                  }`}
                >
                  02 / Email
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="you@example.com"
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full bg-transparent text-lg outline-none transition-all duration-300 md:text-xl ${
                    isLight
                      ? "text-neutral-950 placeholder:text-neutral-500"
                      : "text-white placeholder:text-neutral-300"
                  }`}
                />

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: focusedField === "email" ? 1 : 0,
                  }}
                  className={`absolute bottom-0 left-0 h-px w-full origin-left ${
                    isLight ? "bg-black" : "bg-white"
                  }`}
                />
              </div>

              {/* MESSAGE */}
              <div
                className={`relative border-b py-6 ${
                  isLight ? "border-black/10" : "border-white/[0.08]"
                }`}
              >
                <label
                  htmlFor="message"
                  className={`mb-3 block text-[10px] uppercase tracking-[0.2em] ${
                    focusedField === "message"
                      ? isLight
                        ? "text-neutral-950"
                        : "text-white"
                      : isLight
                        ? "text-neutral-600"
                        : "text-neutral-300"
                  }`}
                >
                  03 / Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  maxLength={5000}
                  placeholder="Tell me about your project, opportunity, or idea..."
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full resize-none bg-transparent text-lg leading-8 outline-none transition-all duration-300 md:text-xl ${
                    isLight
                      ? "text-neutral-950 placeholder:text-neutral-500"
                      : "text-white placeholder:text-neutral-300"
                  }`}
                />

                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: focusedField === "message" ? 1 : 0,
                  }}
                  className={`absolute bottom-0 left-0 h-px w-full origin-left ${
                    isLight ? "bg-black" : "bg-white"
                  }`}
                />
              </div>

              {/* SUBMIT */}
              <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p
                  className={`text-xs leading-6 ${
                    isLight ? "text-neutral-600" : "text-neutral-300"
                  }`}
                >
                  I&apos;ll get back to you as soon as possible.
                </p>

                <motion.button
                  type="submit"
                  disabled={sending || submitted}
                  whileHover={{
                    scale: sending || submitted ? 1 : 1.02,
                  }}
                  whileTap={{
                    scale: sending || submitted ? 1 : 0.97,
                  }}
                  className={`group flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-medium transition-all duration-300 ${
                    submitted
                      ? "bg-emerald-400 text-black"
                      : sending
                        ? isLight
                          ? "bg-neutral-300 text-neutral-600"
                          : "bg-neutral-700 text-neutral-300"
                      : isLight
                        ? "bg-black text-white hover:bg-neutral-800"
                        : "bg-white text-black hover:bg-neutral-200"
                  }`}
                >
                  {submitted ? (
                    <>
                      Message sent
                      <Check size={16} />
                    </>
                  ) : sending ? (
                    "Sending…"
                  ) : (
                    <>
                      Send message
                      <Send
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </motion.button>
              </div>
              {(submitError || submitted) && (
                <p
                  role={submitError ? "alert" : "status"}
                  className={`mt-4 text-sm ${
                    submitError
                      ? "text-red-500"
                      : isLight
                        ? "text-emerald-700"
                        : "text-emerald-400"
                  }`}
                >
                  {submitError ?? "Thanks, your message has been sent."}
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
