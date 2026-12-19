import Image from "next/image";
import ImageReveal from "./ImageReveal";
import { OCCASIONS, WA, waLink } from "@/lib/data";
import Reveal from "./Reveal";
import Swoosh from "./Swoosh";

export default function Occasions() {
  return (
    <section className="px-5 pb-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Perfect For{" "}
            <span className="relative inline-block">
              <span className="text-gradient-brand">Every</span>
              <Swoosh stretch className="absolute -bottom-3.5 left-0 h-3 w-full" />
            </span>{" "}
            Occasion
          </h2>
          <p className="mt-4 text-[18px] font-semibold text-ink-800/75 sm:text-xl">
            Custom prints for individuals, teams, events and businesses.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {OCCASIONS.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="h-full">
              <a
                href={waLink(WA.occasion(o.title))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${o.title} on WhatsApp`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white p-2.5 shadow-lg shadow-brand-600/5 transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-600/15">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                  <ImageReveal delay={0.15 + i * 0.08} className="absolute inset-0">
                    <Image
                      src={o.img}
                      alt={o.title}
                      fill
                      sizes="(min-width:1024px) 20vw, (min-width:768px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </ImageReveal>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-1 pb-2 pt-3.5 text-center">
                  <h3 className="text-[16px] font-extrabold leading-tight text-ink-900">{o.title}</h3>
                  <span className="mt-2 block h-1 w-7 rounded-full bg-gradient-to-r from-brand-500 to-sun-400 transition-all duration-300 group-hover:w-14" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
