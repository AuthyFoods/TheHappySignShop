import { SITE, NAV, WA, waLink, linkProps } from "@/lib/data";
import Logo from "./Logo";
import Icon from "./Icon";
import WhatsAppIcon, { WHATSAPP_PATH } from "./WhatsAppIcon";

const INSTAGRAM_PATH = "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4 6.2 6.2 0 000-12.4zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.4 1.4 0 100 2.9 1.4 1.4 0 000-2.9z";

const social = [
  { label: "Instagram", href: SITE.instagram, bg: "bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]", path: INSTAGRAM_PATH },
  { label: "WhatsApp", href: waLink(WA.general), bg: "bg-[#25d366]", path: WHATSAPP_PATH },
];

const contact = [
  { icon: "Mail", label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: "Phone", label: "Call us", value: SITE.phone, href: `tel:+91${SITE.phone}` },
  { icon: "MapPin", label: "Visit us", value: SITE.address },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative">
      {/* wavy top edge */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className="-mb-px block h-12 w-full sm:h-16 lg:h-20">
        <path d="M0 90 V45 C220 -5 460 5 720 40 S1230 85 1440 25 V90 Z" className="fill-brand-600/30" />
        <path d="M0 90 V62 C250 20 470 28 730 58 S1220 92 1440 48 V90 Z" className="fill-ink-950" />
      </svg>

      <div className="grain relative isolate overflow-hidden bg-ink-950 text-white">
        {/* ambient glows */}
        <div className="absolute -top-24 left-1/2 -z-10 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute -bottom-40 -right-24 -z-10 h-80 w-[34rem] rounded-full bg-brand-500/35 blur-[120px]" />
        <div className="absolute -bottom-32 -left-20 -z-10 h-64 w-96 rounded-full bg-sun-500/10 blur-[110px]" />
        {/* giant faint watermark */}
        <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-6 -z-10 select-none whitespace-nowrap text-center text-[15vw] font-extrabold leading-none tracking-tighter text-white/[0.035]">
          HAPPY SIGNSHOP
        </p>

        <div className="mx-auto max-w-7xl px-5 pt-6">
          {/* CTA strip */}
          <div className="glass flex flex-col items-center justify-between gap-5 rounded-3xl px-6 py-6 text-center sm:px-8 md:flex-row md:text-left">
            <div>
              <h3 className="text-xl font-extrabold sm:text-2xl">
                Ready to make your brand <span className="text-gradient-sun">stand out?</span>
              </h3>
              <p className="mt-1 text-sm text-white/65">Tell us what you need — we&apos;ll print it for you with premium quality.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={waLink(WA.quote)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-sun-500 px-6 py-3 text-sm font-bold text-ink-900 shadow-lg shadow-sun-500/25 transition hover:-translate-y-1 hover:bg-sun-400"
              >
                <WhatsAppIcon className="h-4 w-4" /> Get a Custom Quote
              </a>
              <a
                href={`tel:+91${SITE.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-white/15"
              >
                <Icon name="Phone" className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>

          {/* main grid */}
          <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.5fr_1fr] lg:gap-10">
            <div>
              <Logo dark />
              <p className="mt-5 max-w-xs text-[16px] font-medium leading-relaxed text-white/70">
                Your go-to destination for custom printed button badges, mouse pads, magnetic badges and more.
              </p>
              <div className="mt-6 flex gap-3">
                {social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`grid h-11 w-11 place-items-center rounded-xl text-white shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:scale-105 ${s.bg}`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d={s.path} /></svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-sun-400">Quick Links</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {NAV.map((n) => (
                  <li key={n.label}>
                    <a href={n.href} {...linkProps(n.href)} className="group inline-flex items-center gap-2 transition hover:text-white">
                      <span className="h-1 w-1 rounded-full bg-sun-500 transition-all group-hover:w-3" />
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-sun-400">Contact Us</h3>
              <ul className="mt-5 space-y-4">
                {contact.map((c) => {
                  const body = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-400 transition group-hover:bg-sun-500 group-hover:text-ink-900">
                        <Icon name={c.icon} className="h-4.5 w-4.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/45">{c.label}</span>
                        <span className="block break-words text-sm text-white/85">{c.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a href={c.href} className="group flex items-start gap-3 transition hover:text-white">{body}</a>
                      ) : (
                        <div className="group flex items-start gap-3">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-sun-400">Follow Us</h3>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 block rounded-2xl bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] p-px transition hover:-translate-y-1"
              >
                <span className="flex items-center gap-3 rounded-2xl bg-ink-900 px-4 py-3.5">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-[#ff4d9a]" aria-hidden="true"><path d={INSTAGRAM_PATH} /></svg>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{SITE.instagramHandle}</span>
                    <span className="block text-xs text-white/50">Follow on Instagram</span>
                  </span>
                  <Icon name="ArrowUpRight" className="h-4 w-4 text-white/50 transition group-hover:text-white" />
                </span>
              </a>
            </div>
          </div>

          {/* bottom bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
            <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <p className="hidden sm:block">Crafted with care in Bengaluru, India</p>
            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              Back to top
              <Icon name="ChevronDown" className="h-3.5 w-3.5 rotate-180 transition group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
