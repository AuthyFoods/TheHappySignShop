"use client";
import { motion } from "framer-motion";

const outer = { hidden: {}, show: {} };

/**
 * Wipes an image in (clip-path) with a slight zoom-out when it scrolls into view.
 * The observed element (outer) is never clipped, so the in-view trigger always fires;
 * only the inner layer is clipped/animated.
 */
export default function ImageReveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={outer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
    >
      <motion.div
        className="h-full w-full"
        variants={{
          hidden: { clipPath: "inset(0% 0% 100% 0%)", scale: 1.08 },
          show: {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            transition: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
