"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { IMG, WA, waLink } from "@/lib/data";
import Icon from "./Icon";
import Magnetic from "./Magnetic";

const WORDS = ["Custom", "Prints", "That", "Make", "You"];

export default function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const rotY = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const rotX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const bgX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const bgY = useTransform(sy, [-0.5, 0.5], [-20, 20]);

  const { scrollY } = useScroll();
  const copyY = useTransform(scrollY, [0, 700], [0, -70]);
  const visY = useTransform(scrollY, [0, 700], [0, 90]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="grain relative isolate flex min-h-[calc(100svh+5rem)] items-center overflow-hidden bg-ink-950 pb-24 pt-24 sm:pb-28 sm:pt-28 lg:min-h-[calc(100svh-1.5rem)] lg:pb-32 lg:pt-24"
    >
      {/* ambient background */}
      <motion.div style={{ x: bgX, y: bgY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_95%,rgba(141,88,247,0.55),transparent_55%),radial-gradient(ellipse_at_10%_0%,rgba(117,54,238,0.35),transparent_50%)]" />
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-brand-600/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[30rem] w-[30rem] rounded-full bg-brand-500/30 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sun-500/15 blur-[110px]" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-5 px-5 sm:gap-10 lg:grid-cols-2 lg:gap-14">
        {/* copy */}
        <motion.div style={{ y: copyY }}>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-sun-300 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.16em]"
          >
            <Icon name="Sparkles" className="h-3.5 w-3.5" /> Custom Printing &amp; Merchandise
          </motion.span>

          <h1 className="mt-4 text-[2.15rem] font-extrabold leading-[1.04] tracking-tight text-white sm:mt-6 sm:text-6xl sm:leading-[1.02] xl:text-7xl">
            {WORDS.map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="text-gradient-sun inline-block pr-2 italic"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                Stand Out
              </motion.span>
            </span>
            <motion.svg
              viewBox="0 0 220 14"
              className="mt-1 block h-2.5 w-40 text-sun-500 sm:h-3 sm:w-52"
              aria-hidden="true"
            >
              <motion.path
                d="M3 9 C 50 2, 110 2, 217 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 1.1 }}
              />
            </motion.svg>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-3 max-w-lg text-base font-semibold leading-snug text-white/80 sm:mt-6 sm:text-xl sm:leading-normal"
          >
            Button Badges, Mouse Pads, Magnetic Badges and more — high-quality, fully customizable and perfect for every occasion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="mt-5 flex flex-nowrap gap-3 sm:mt-8 sm:gap-4"
          >
            <Magnetic className="min-w-0 flex-1 sm:flex-none">
              <a
                href="#products"
                className="btn-shine flex w-full items-center justify-center whitespace-nowrap rounded-full bg-sun-500 px-3 py-3 text-[14px] sm:inline-flex sm:w-auto font-bold text-ink-900 shadow-xl shadow-sun-500/30 transition hover:bg-sun-400 hover:shadow-sun-500/50 active:scale-95 sm:px-7 sm:py-3.5 sm:text-base"
              >
                Shop Products
              </a>
            </Magnetic>
            <Magnetic className="min-w-0 flex-1 sm:flex-none">
              <a
                href={waLink(WA.quote)}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex w-full items-center justify-center whitespace-nowrap rounded-full px-3 py-3 text-[14px] sm:inline-flex sm:w-auto font-bold text-white transition hover:bg-white/15 active:scale-95 sm:px-7 sm:py-3.5 sm:text-base"
              >
                Get Custom Quote
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-9 hidden flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/80 sm:flex"
          >
            {[
              ["Crown", "Premium Quality"],
              ["Truck", "Pan India Delivery"],
              ["ShieldCheck", "Bulk Orders"],
            ].map(([i, t]) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name={i} className="h-4 w-4 text-sun-400" /> {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* visual */}
        <motion.div
          style={{ y: visY }}
          initial={{ opacity: 0, scale: 0.4, rotate: -14, y: 140 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          transition={{
            opacity: { duration: 0.4, delay: 0.3 },
            default: { type: "spring", stiffness: 120, damping: 11, mass: 0.9, delay: 0.3 },
          }}
          className="relative mx-auto w-full max-w-2xl [perspective:1200px]"
        >
          <div className="absolute inset-6 animate-spin-slow rounded-full border border-dashed border-white/20" />
          <div className="absolute inset-x-6 inset-y-10 rounded-full bg-gradient-to-tr from-brand-500/50 via-brand-400/20 to-sun-500/40 blur-3xl" />
          <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative animate-float [transform-style:preserve-3d]">
            <Image
              src={IMG.hero}
              alt="Custom printed button badges, mouse pad and magnetic badge"
              width={1536}
              height={1024}
              priority
              sizes="(min-width:1024px) 50vw, 100vw"
              className="relative z-10 h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
            />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="glass absolute -bottom-2 left-0 z-20 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:-left-4 sm:flex"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sun-500 text-ink-900">
              <Icon name="Star" className="h-5 w-5 fill-current" />
            </span>
            <div className="text-white">
              <p className="text-sm font-extrabold leading-none">500+ Happy</p>
              <p className="text-xs text-white/60">Customers</p>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="glass absolute right-0 top-0 z-20 hidden rounded-2xl px-4 py-3 text-white sm:-right-2 sm:block"
          >
            <p className="text-sm font-extrabold leading-none text-sun-400">Pan India</p>
            <p className="text-xs text-white/60">Fast Delivery</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
