import { WHY } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Swoosh from "./Swoosh";

export default function WhyChoose() {
  return (
    <section id="why" className="px-5 pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-brand-100 bg-white px-6 py-8 shadow-xl shadow-brand-600/10 sm:px-8 lg:px-10 lg:py-9">
        {/* soft ambient glows */}
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-200/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-10 h-56 w-56 rounded-full bg-sun-300/25 blur-3xl" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[auto_auto_1fr] lg:gap-8">
          {/* heading */}
          <Reveal x={-24} y={0}>
            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-ink-900 sm:text-4xl">
              Why Choose
              <br />
              The Happy
              <br />
              <span className="text-gradient-brand">Signshop?</span>
            </h2>
            <Swoosh className="mt-2 h-4 w-44" />
          </Reveal>

          <div className="hidden h-24 w-px bg-gradient-to-b from-transparent via-brand-200 to-transparent lg:block" />

          {/* features */}
          <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-brand-100">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.1} className="lg:px-5 lg:first:pl-0 lg:last:pr-0">
                <div className="group flex h-full items-center gap-3.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 ring-4 ring-brand-50/80 transition duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-brand-700 group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-600/30">
                    <Icon name={w.icon} className="h-5 w-5 transition group-hover:-rotate-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-extrabold leading-tight text-ink-900 lg:whitespace-nowrap">{w.title}</h3>
                    <p className="mt-1 text-[16px] font-medium leading-snug text-ink-800/70">{w.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
