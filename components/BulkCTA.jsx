import Image from "next/image";
import Parallax from "./Parallax";
import { IMG, WA, waLink } from "@/lib/data";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Sparkle from "./Sparkle";

export default function BulkCTA() {
  return (
    <section id="bulk" className="px-5 pb-24 pt-8">
      <Reveal className="mx-auto max-w-7xl">
        {/* Not overflow-hidden so the boxes can pop out above the pill. */}
        <div className="relative isolate rounded-[2.5rem] border border-brand-200 bg-gradient-to-r from-brand-100 via-white to-brand-100 px-6 py-8 shadow-xl shadow-brand-600/10 lg:rounded-full lg:px-12 lg:py-5">
          <div className="absolute inset-0 -z-10 overflow-hidden rounded-[2.5rem] lg:rounded-full">
            <div className="absolute -right-10 -top-16 h-60 w-60 rounded-full bg-brand-300/40 blur-3xl" />
            <div className="absolute -bottom-16 left-10 h-52 w-52 rounded-full bg-sun-400/25 blur-3xl" />
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-[auto_auto_1fr_auto] lg:gap-8">
            <Parallax distance={14} className="mx-auto -mt-14 w-64 lg:-mb-3 lg:-mt-16 lg:w-72">
              <Image
                src={IMG.bulk}
                alt="Boxes of bulk custom printed merchandise"
                width={1536}
                height={1024}
                sizes="(min-width:1024px) 288px, 256px"
                className="h-auto w-full animate-float-slow drop-shadow-[0_20px_24px_rgba(60,26,147,0.3)]"
              />
            </Parallax>

            <div className="hidden h-20 w-px bg-gradient-to-b from-transparent via-brand-300 to-transparent lg:block" />

            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">
                Need a <span className="text-gradient-brand">Bulk Order?</span>
              </h2>
              <p className="mt-2 max-w-xl text-[16px] font-semibold text-ink-800/75 sm:text-lg">
                Get custom printed merchandise for your company, event or organization at special prices.
              </p>
            </div>

            <div className="relative mx-auto lg:mx-0">
              <Sparkle className="absolute -right-5 -top-6 hidden h-8 w-8 lg:block" />
              <a
                href={waLink(WA.bulk)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 font-bold text-white shadow-xl shadow-brand-600/30 transition hover:-translate-y-1 hover:bg-brand-700"
              >
                Get Bulk Quote
                <Icon name="ArrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
