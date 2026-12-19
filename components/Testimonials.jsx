import { TESTIMONIALS } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Swoosh from "./Swoosh";
import AutoSlider from "./AutoSlider";

// Auto-scroll speed in px/second (user can swipe / drag at any time; it pauses while they do).
const SPEED = 50;
// Make sure one "set" is long enough to fill even a very wide screen, so the loop never shows a gap.
const MIN_CARDS_PER_SET = 8;

function Card({ t }) {
  return (
    <figure className="group relative flex h-full w-[300px] flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-lg shadow-brand-600/5 transition duration-300 hover:-translate-y-2 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-600/15 sm:w-[380px]">
      {/* top: quote mark + rating */}
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-sun-400/15">
          <Icon name="Quote" className="h-6 w-6 fill-sun-500 text-sun-500" />
        </span>
        <div className="flex gap-0.5 text-sun-500" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, k) => (
            <Icon key={k} name="Star" className="h-[18px] w-[18px] fill-current" />
          ))}
        </div>
      </div>

      <blockquote className="mt-4 flex-1 text-base font-medium leading-relaxed text-ink-800/80">{t.quote}</blockquote>

      {/* author */}
      <figcaption className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-extrabold text-white ring-4 ring-brand-50">
          {t.name[0]}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-extrabold leading-tight text-ink-900">{t.name}</span>
          <span className="block truncate text-sm text-ink-800/60">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const copies = Math.max(1, Math.ceil(MIN_CARDS_PER_SET / TESTIMONIALS.length));
  const set = Array.from({ length: copies }).flatMap(() => TESTIMONIALS);

  return (
    <section className="pb-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            What Our{" "}
            <span className="relative inline-block">
              <span className="text-gradient-brand">Customers</span>
              <Swoosh stretch className="absolute -bottom-3.5 left-0 h-3 w-full" />
            </span>{" "}
            Say
          </h2>
        </Reveal>
      </div>

      {/* endless slider: auto-scrolls, swipe / drag to move it yourself */}
      <AutoSlider
        speed={SPEED}
        className="mt-12 py-8 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      >
        {[0, 1, 2].map((dup) =>
          set.map((t, i) => (
            <div key={`${dup}-${i}`} className="shrink-0 pr-6" aria-hidden={dup !== 1 ? "true" : undefined}>
              <Card t={t} />
            </div>
          ))
        )}
      </AutoSlider>
    </section>
  );
}
