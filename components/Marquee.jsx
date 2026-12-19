"use client";
import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "framer-motion";
import { MARQUEE } from "@/lib/data";

// The track renders one long set twice; moving by exactly one set's width and wrapping gives a
// seamless loop. Speed is driven per-frame: it cruises at `speed` px/s, speeds up with the page's
// scroll velocity, and flips direction when the user scrolls back up.
function Track({ words, variant, speed, dir, velocity, active, reduced }) {
  const set = [...words, ...words];
  const x = useMotionValue(0);
  const box = useRef(null);
  const half = useRef(0);
  const hovered = useRef(false);
  const scrollDir = useRef(1);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => { half.current = el.scrollWidth / 2; };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (!active.current || hovered.current || !half.current) return;
    const dt = Math.min(delta, 64) / 1000; // ignore long frames (tab was hidden)
    const v = reduced ? 0 : velocity.get(); // px/s, signed
    if (Math.abs(v) > 40) scrollDir.current = v > 0 ? 1 : -1;
    const boost = 1 + Math.min(Math.abs(v) / 250, 9); // up to ~10x when scrolling fast
    let next = x.get() + dir * scrollDir.current * speed * boost * dt;
    // wrap into (-half, 0]
    if (next <= -half.current) next += half.current;
    else if (next > 0) next -= half.current;
    x.set(next);
  });

  return (
    <motion.div
      ref={box}
      style={{ x }}
      onPointerEnter={() => { hovered.current = true; }}
      onPointerLeave={() => { hovered.current = false; }}
      className="flex w-max items-center will-change-transform"
    >
      {[0, 1].map((dup) =>
        set.map((t, i) => (
          <span key={`${dup}-${i}`} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
            {variant === "dark" ? (
              <span
                className={`text-xl font-extrabold uppercase tracking-wider sm:text-2xl ${
                  i % 2 === 0
                    ? "text-white"
                    : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)]"
                }`}
              >
                {t}
              </span>
            ) : (
              <span className="text-xl font-extrabold uppercase tracking-wider text-ink-900 sm:text-2xl">{t}</span>
            )}
            <span
              className={`text-xl ${variant === "dark" ? "text-sun-400 drop-shadow-[0_0_8px_rgba(255,198,26,0.8)]" : "text-ink-900/70"}`}
            >
              ✦
            </span>
          </span>
        ))
      )}
    </motion.div>
  );
}

export default function Marquee() {
  const reversed = [...MARQUEE].reverse();
  const reduced = useReducedMotion();
  const wrap = useRef(null);
  const inView = useInView(wrap, { margin: "200px 0px" });
  const active = useRef(false);
  active.current = inView;

  const { scrollY } = useScroll();
  const raw = useVelocity(scrollY);
  const velocity = useSpring(raw, { damping: 50, stiffness: 400 });

  return (
    <div ref={wrap} className="relative mt-8 h-24 overflow-x-clip sm:mt-14 sm:h-44" aria-hidden="true">
      {/* back ribbon: yellow, tilted one way, scrolls right */}
      <div className="absolute inset-x-[-6%] top-1/2 -translate-y-1/2 rotate-[2.4deg] sm:rotate-[1.6deg] bg-gradient-to-r from-sun-500 via-sun-300 to-[#ff9d2e] py-3.5 shadow-xl shadow-sun-600/20">
        <Track words={reversed} variant="light" speed={60} dir={1} velocity={velocity} active={active} reduced={reduced} />
      </div>
      {/* front ribbon: violet, crosses the yellow one, scrolls left */}
      <div className="absolute inset-x-[-6%] top-1/2 -translate-y-1/2 -rotate-[2.4deg] sm:-rotate-[1.6deg] bg-gradient-to-r from-ink-900 via-ink-700 to-ink-900 py-3.5 shadow-2xl shadow-ink-950/40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(141,88,247,0.35),transparent_70%)]" />
        <div className="relative">
          <Track words={MARQUEE} variant="dark" speed={80} dir={-1} velocity={velocity} active={active} reduced={reduced} />
        </div>
      </div>
    </div>
  );
}
