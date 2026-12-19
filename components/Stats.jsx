import { STATS } from "@/lib/data";
import Icon from "./Icon";
import Counter from "./Counter";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="relative z-10 -mt-20 px-5 lg:-mt-24">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white px-6 py-6 shadow-2xl shadow-ink-950/30 ring-1 ring-brand-100 sm:px-8 lg:rounded-full lg:px-12 lg:py-5">
          {/* soft tint so the bar isn't flat white */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-50 via-white to-sun-300/20" />

          <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-brand-100">
            {STATS.map((s) => (
              <div key={s.label} className="group flex items-center gap-3.5 lg:justify-center lg:px-4">
                <Icon
                  name={s.icon}
                  strokeWidth={1.6}
                  className="h-9 w-9 shrink-0 text-brand-600 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:h-10 sm:w-10"
                />
                <div>
                  <p className="text-xl font-extrabold leading-none text-ink-900 sm:text-2xl">
                    {s.text ? s.text : <Counter to={s.value} suffix={s.suffix} />}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-800/65 sm:text-sm">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
