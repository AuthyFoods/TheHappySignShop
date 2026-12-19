import Image from "next/image";
import Parallax from "./Parallax";
import { CUSTOM_POINTS, IMG, WA, waLink } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";

export default function CustomBanner() {
  return (
    <section id="custom" className="px-5 pb-24 pt-6">
      <Reveal className="mx-auto max-w-7xl">
        {/* Not overflow-hidden: the product image is allowed to pop out above the banner. */}
        <div className="relative isolate rounded-[2rem] bg-gradient-to-r from-ink-900 via-ink-800 to-ink-700 px-6 py-7 shadow-2xl shadow-ink-900/30 sm:px-8 lg:px-10 lg:py-6">
          {/* clipped decoration layer */}
          <div className="grain absolute inset-0 -z-10 overflow-hidden rounded-[2rem]">
            <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-brand-400/30 blur-[90px]" />
            <div className="absolute -bottom-24 left-1/4 h-60 w-72 rounded-full bg-sun-500/15 blur-[90px]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_50%,rgba(141,88,247,0.25),transparent_55%)]" />
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-[1.25fr_1fr_0.85fr] lg:gap-8">
            {/* image pops out of the top edge */}
            <div className="relative mx-auto -mt-16 w-full max-w-md lg:-mb-3 lg:-mt-14 lg:max-w-none">
              <Parallax distance={18}>
                <Image
                  src={IMG.customDesign}
                  alt="Custom badge and mouse pad design"
                  width={1960}
                  height={802}
                  sizes="(min-width:1024px) 45vw, 90vw"
                  className="h-auto w-full animate-float-slow drop-shadow-[0_22px_26px_rgba(0,0,0,0.45)]"
                />
              </Parallax>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold leading-[1.1] text-white sm:text-[2rem]">
                Get Your Own
                <br />
                <span className="text-gradient-sun">Custom Design</span>
              </h2>
              <p className="mt-3 max-w-sm text-[16px] font-semibold text-white/80 sm:text-base">
                Print your logo, artwork or message on badges, mouse pads and magnetic badges.
              </p>
              <a
                href={waLink(WA.custom)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group mt-5 inline-flex items-center gap-2 rounded-full bg-sun-500 px-6 py-3 text-sm font-bold text-ink-900 shadow-xl shadow-sun-500/25 transition hover:-translate-y-1 hover:bg-sun-400"
              >
                Request a Custom Quote
              </a>
            </div>

            <ul className="space-y-3 border-t border-white/15 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {CUSTOM_POINTS.map((t, i) => (
                <Reveal
                  as="li"
                  key={t}
                  x={20}
                  y={0}
                  delay={0.15 + i * 0.1}
                  className="flex items-center gap-3 text-sm font-semibold text-white/90"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun-500 text-ink-900 shadow-md shadow-sun-500/30">
                    <Icon name="Check" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
