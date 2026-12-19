"use client";
import { useRef } from "react";
import Image from "next/image";
import { FEATURED, WA, waLink } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Sparkle from "./Sparkle";

function Arrow({ dir, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir < 0 ? "Previous designs" : "Next designs"}
      className={`place-items-center rounded-full border border-brand-100 bg-white text-brand-600 shadow-lg shadow-brand-600/10 transition hover:scale-110 hover:bg-brand-600 hover:text-white ${className}`}
    >
      <Icon name={dir < 0 ? "ChevronLeft" : "ChevronRight"} className="h-5 w-5" />
    </button>
  );
}

export default function Featured() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.7;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="px-5 pb-16">
      <Reveal className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
          {/* heading (+ compact arrows on mobile, swipe works too) */}
          <div className="flex items-end justify-between gap-4 lg:block lg:w-56 lg:shrink-0">
            <div>
              <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-ink-900 sm:text-4xl">
                <span className="relative inline-block">
                  Featured
                  <Sparkle className="absolute -right-9 -top-4 h-8 w-8" />
                </span>
                <br />
                <span className="text-gradient-brand">Designs</span>
              </h2>
              <p className="mt-3 max-w-[16rem] text-[16px] font-semibold text-ink-800/75">A glimpse of what you can create with us.</p>
            </div>
            <div className="flex shrink-0 gap-2 lg:hidden">
              <Arrow dir={-1} onClick={() => scroll(-1)} className="grid h-10 w-10" />
              <Arrow dir={1} onClick={() => scroll(1)} className="grid h-10 w-10" />
            </div>
          </div>

          {/* carousel: full-bleed + swipeable on mobile, arrows on the sides on desktop */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <Arrow dir={-1} onClick={() => scroll(-1)} className="hidden h-11 w-11 shrink-0 lg:grid" />
            <div
              ref={track}
              className="no-scrollbar -mx-5 flex min-w-0 flex-1 snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto overscroll-x-contain px-5 py-5 lg:mx-0 lg:scroll-pl-0 lg:px-1"
            >
              {FEATURED.map((f) => (
                <a
                  key={f.title}
                  href={waLink(WA.featured(f.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order something like ${f.title} on WhatsApp`}
                  className="group relative block aspect-[3/2] w-[78%] shrink-0 snap-start overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg shadow-brand-600/10 sm:w-72 lg:w-[calc((100%-3rem)/4)]"
                >
                  <Image
                    src={f.img}
                    alt={f.title}
                    fill
                    sizes="(min-width:1024px) 20vw, (min-width:640px) 288px, 78vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* title chip: always visible on touch screens, slides in on hover for desktop */}
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent p-3 pt-8 text-sm font-bold text-white transition-transform duration-300 lg:translate-y-full lg:group-hover:translate-y-0">
                    {f.title}
                  </span>
                </a>
              ))}
            </div>
            <Arrow dir={1} onClick={() => scroll(1)} className="hidden h-11 w-11 shrink-0 lg:grid" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
