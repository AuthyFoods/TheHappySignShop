"use client";
import { motion } from "framer-motion";

// Hand-drawn style underline that draws itself when scrolled into view.
// `stretch` makes it fill whatever box it is given (e.g. to sit under a single word).
export default function Swoosh({ className = "", stretch = false }) {
  return (
    <svg
      viewBox="0 0 220 16"
      className={className}
      aria-hidden="true"
      fill="none"
      preserveAspectRatio={stretch ? "none" : "xMidYMid meet"}
    >
      <defs>
        <linearGradient id="swoosh-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffc61a" />
          <stop offset="1" stopColor="#ff9d2e" />
        </linearGradient>
      </defs>
      <motion.path
        d="M4 4 Q 110 15 216 4"
        stroke="url(#swoosh-grad)"
        strokeWidth="4.5"
        strokeLinecap="round"
        vectorEffect={stretch ? "non-scaling-stroke" : undefined}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
      />
    </svg>
  );
}
