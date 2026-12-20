import Image from "next/image";
import { TESTIMONIALS, GOOGLE_REVIEWS } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";
import GoogleIcon from "./GoogleIcon";
import Swoosh from "./Swoosh";
import AutoSlider from "./AutoSlider";

// Auto-scroll speed in px/second (user can swipe / drag at any time; it pauses while they do).
const SPEED = 50;
// Make sure one "set" is long enough to fill even a very wide screen, so the loop never shows a gap.
const MIN_CARDS_PER_SET = 6;

function Card({ t }) {
  return (
    <figure className="group relative flex h-full w-[300px] flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-lg shadow-brand-600/5 transition duration-300 hover:-translate-y-2 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-600/15 sm:w-[380px]">
      {t.img ? (
        /* customer photo */
        <div className="relative min-h-[225px] flex-1 overflow-hidden bg-brand-50 sm:min-h-[285px]">
          {t.imgFit === "cover" ? (
            /* portrait / tall photos: fill the box and focus on the important part */
            <Image
              src={t.img}
              alt={t.imgAlt || `Photo shared by ${t.name}`}
              fill
              sizes="(min-width:640px) 380px, 300px"
              style={{ objectPosition: t.imgPos || "50% 50%" }}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <>
              {/* landscape photos: shown in full; a blurred copy fills any spare space */}
              <Image
                src={t.img}
                alt=""
                fill
                aria-hidden="true"
                sizes="120px"
                className="scale-125 object-cover opacity-70 blur-2xl"
              />
              <Image
                src={t.img}
                alt={t.imgAlt || `Photo shared by ${t.name}`}
                fill
                sizes="(min-width:640px) 380px, 300px"
                className="object-contain transition-transform duration-700 group-hover:scale-105"
              />
            </>
          )}
        </div>
      ) : (
        /* no photo: the review itself fills the same space, so every card lines up */
        <div className="relative flex min-h-[225px] flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-ink-900 via-ink-800 to-brand-600 p-7 sm:min-h-[285px]">
          <Icon name="Quote" className="pointer-events-none absolute -right-5 -top-5 h-36 w-36 fill-white/10 text-white/10" />
          <blockquote className="relative text-center text-lg font-semibold leading-relaxed text-white sm:text-xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
        </div>
      )}

      <div className="flex shrink-0 flex-col p-5 pt-4 sm:p-6 sm:pt-5">
        <div className="flex items-center justify-between">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-brand-100 bg-white shadow-sm" title="Google review">
            <GoogleIcon className="h-5 w-5" />
          </span>
          <div className="flex gap-0.5 text-sun-500" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, k) => (
              <Icon key={k} name="Star" className="h-[18px] w-[18px] fill-current" />
            ))}
          </div>
        </div>

        {t.img && <blockquote className="my-4 text-[15px] font-medium leading-relaxed text-ink-800/80 sm:text-base">{t.quote}</blockquote>}

        {/* author */}
        <figcaption className="mt-4 flex items-center gap-3 border-t border-brand-100 pt-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 font-extrabold text-white ring-4 ring-brand-50">
            {t.name[0].toUpperCase()}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-extrabold leading-tight text-ink-900">{t.name}</span>
            <span className="block truncate text-sm text-ink-800/60">{t.role}</span>
          </span>
        </figcaption>
      </div>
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
          <a
            href={GOOGLE_REVIEWS.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex max-w-full items-center gap-2 whitespace-nowrap rounded-full border border-brand-100 bg-white px-4 py-2.5 sm:gap-3 sm:px-5 shadow-lg shadow-brand-600/10 transition hover:-translate-y-0.5 hover:border-brand-200"
          >
            <span className="text-lg font-extrabold text-ink-900 sm:text-xl">{GOOGLE_REVIEWS.rating}</span>
            <span className="flex gap-0.5 text-sun-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, k) => (
                <Icon key={k} name="Star" className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
              ))}
            </span>
            <span className="text-[13px] font-semibold text-ink-800/70 sm:text-sm">
              {GOOGLE_REVIEWS.count} reviews on
            </span>
            <span className="flex items-center gap-1 text-[13px] font-extrabold text-ink-900 sm:gap-1.5 sm:text-sm">
              <GoogleIcon className="h-4 w-4 sm:h-5 sm:w-5" /> Google
            </span>
          </a>
        </Reveal>
      </div>

      {/* endless slider: auto-scrolls, swipe / drag to move it yourself */}
      <AutoSlider
        speed={SPEED}
        className="mt-12 py-8 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      >
        {[0, 1, 2].map((dup) =>
          set.map((t, i) => (
            <div key={`${dup}-${i}`} className="flex shrink-0 pr-6" aria-hidden={dup !== 1 ? "true" : undefined}>
              <Card t={t} />
            </div>
          ))
        )}
      </AutoSlider>

      <div className="mt-2 text-center">
        <a
          href={GOOGLE_REVIEWS.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine inline-flex items-center gap-2.5 rounded-full bg-brand-600 px-7 py-3.5 font-bold text-white shadow-xl shadow-brand-600/30 transition hover:-translate-y-1 hover:bg-brand-700 active:scale-95"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white">
            <GoogleIcon className="h-4 w-4" />
          </span>
          View all Google reviews
        </a>
      </div>
    </section>
  );
}
