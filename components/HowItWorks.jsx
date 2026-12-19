import { Fragment } from "react";
import { STEPS } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Swoosh from "./Swoosh";

export default function HowItWorks() {
  const last = STEPS.length - 1;

  return (
    <section id="how" className="px-5 pb-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            How It <span className="text-gradient-brand">Works</span>
          </h2>
          <Swoosh className="mx-auto mt-1 h-3.5 w-28" />
          <p className="mt-3 text-[18px] font-semibold text-ink-800/75 sm:text-xl">Get your custom prints in just 4 simple steps.</p>
        </Reveal>

        {/* mobile: vertical timeline (rail + cards) · tablet: 2×2 · desktop: one row with arrows */}
        <div className="mt-12 grid gap-y-8 sm:mt-14 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-9 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-x-3">
          {STEPS.map((s, i) => (
            <Fragment key={s.title}>
              <Reveal delay={i * 0.12} className="relative h-full">
                {/* mobile timeline rail: dashed line running through the number nodes */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[1.0625rem] w-0 border-l-2 border-dashed border-brand-300 sm:hidden ${
                    i === 0 ? "top-1/2" : "top-0"
                  } ${i === last ? "bottom-1/2" : "-bottom-8"}`}
                />

                <div className="group relative ml-14 flex h-full items-center gap-4 rounded-2xl border border-brand-100 bg-gradient-to-br from-white to-brand-50 px-5 py-5 shadow-lg shadow-brand-600/5 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-600/15 sm:ml-0 sm:py-6">
                  {/* number node: on the rail (mobile) / floating above the card (sm+) */}
                  <span className="absolute -left-14 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-extrabold text-white shadow-lg shadow-brand-600/40 ring-4 ring-[#f8f5ff] sm:-top-4 sm:left-1/2 sm:h-8 sm:w-8 sm:-translate-x-1/2 sm:translate-y-0">
                    {i + 1}
                  </span>
                  {/* little pointer joining the node to the card (mobile only) */}
                  <span aria-hidden="true" className="absolute -left-5 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-gradient-to-r from-brand-300 to-transparent sm:hidden" />

                  <Icon
                    name={s.icon}
                    strokeWidth={1.6}
                    className="h-10 w-10 shrink-0 text-brand-600 transition duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:text-brand-700 sm:h-11 sm:w-11"
                  />
                  <div className="min-w-0">
                    <h3 className="font-extrabold leading-tight text-ink-900">{s.title}</h3>
                    <p className="mt-1 text-[16px] font-medium leading-snug text-ink-800/70">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
              {i < last && (
                <div className="hidden place-items-center text-brand-400 lg:grid" aria-hidden="true">
                  <Icon name="ArrowRight" strokeWidth={2.2} className="h-6 w-6 animate-nudge" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
