"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Moves its children vertically as the block scrolls through the viewport. */
export default function Parallax({ children, distance = 40, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
