import Image from "next/image";
import ImageReveal from "./ImageReveal";
import { PRODUCTS, WA, waLink } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import Icon from "./Icon";

export default function Products() {
  return (
    <section id="products" className="relative px-5 py-16 sm:py-24">
      <div className="pointer-events-none absolute left-0 top-20 -z-0 h-72 w-72 rounded-full bg-brand-200/50 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Our Products"
            title="Explore Our Range of"
            accent="Custom Printed Merchandise"
          />
          <Reveal delay={0.1}>
            <a href={waLink(WA.catalogue)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-brand-600 hover:gap-3 transition-all">
              View All Products <Icon name="ArrowRight" className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <TiltCard className="group h-full">
                <article className="relative h-full overflow-hidden rounded-[1.75rem] border border-brand-100 bg-white shadow-xl shadow-brand-600/5 transition-shadow duration-300 hover:shadow-2xl hover:shadow-brand-600/20">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <ImageReveal delay={i * 0.12} className="absolute inset-0">
                      <Image
                        src={p.img}
                        alt={p.title}
                        fill
                        sizes="(min-width:768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </ImageReveal>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>
                  <div className="flex items-center gap-4 p-5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-600">
                      <Icon name={p.icon} className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-extrabold text-ink-900">{p.title}</h3>
                      <p className="text-[16px] font-medium text-ink-800/70">{p.desc}</p>
                    </div>
                    <a
                      href={waLink(p.msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${p.title}`}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition group-hover:bg-sun-500 group-hover:text-ink-900 group-hover:rotate-[-45deg]"
                    >
                      <Icon name="ArrowRight" className="h-5 w-5" />
                    </a>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
