"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type TypingTextProps = {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  cursor?: boolean;
  onComplete?: () => void;
};

export default function TypingText({
  text,
  speed = 55,
  delay = 0,
  className = "",
  cursor = true,
  onComplete,
}: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);
  const completed = displayedText.length >= text.length;

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started || completed) return;

    const timer = setTimeout(() => {
      const nextText = text.slice(0, displayedText.length + 1);
      setDisplayedText(nextText);
      if (nextText.length >= text.length) onComplete?.();
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, text, speed, started, completed, onComplete]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: started ? 1 : 0 }}
      className={className}
    >
      {displayedText}

      {cursor && started && !completed && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="ml-1 inline-block"
        >
          ▌
        </motion.span>
      )}
    </motion.span>
  );
}
