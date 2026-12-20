"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV, SITE, WA, waLink, linkProps } from "@/lib/data";
import Logo from "./Logo";
import Icon from "./Icon";
import WhatsAppIcon from "./WhatsAppIcon";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } },
};
const item = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // lock page scroll + close on Escape while the sidebar is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setSub(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-ink-950/80 py-2 shadow-lg shadow-black/20 backdrop-blur-xl" : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
          <a href="#home" aria-label="The Happy Signshop home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((n) => (
              <div key={n.label} className="group relative">
                <a
                  href={n.href}
                  {...linkProps(n.href)}
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-sun-400"
                >
                  {n.label}
                  {n.children && <Icon name="ChevronDown" className="h-3.5 w-3.5 transition group-hover:rotate-180" />}
                </a>
                {n.children && (
                  <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="min-w-48 rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-2xl backdrop-blur-xl">
                      {n.children.map((c) => (
                        <a key={c.label} href={c.href} {...linkProps(c.href)} className="block rounded-xl px-4 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-sun-400">
                          {c.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={waLink(WA.quote)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine hidden items-center gap-2 rounded-full bg-sun-500 px-5 py-2.5 text-sm font-bold text-ink-900 shadow-lg shadow-sun-500/30 transition hover:-translate-y-0.5 hover:bg-sun-400 sm:inline-flex"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" /> Get a Quote
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
            >
              <Icon name="Menu" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar — rendered outside <header> because the header's backdrop-filter would otherwise
          become the containing block for these fixed elements. */}
      <AnimatePresence>
        {open && (
          <div key="sidebar" className="lg:hidden">
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
              className="fixed inset-0 z-[70] bg-ink-950/60 backdrop-blur-sm"
            />

            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="fixed inset-y-0 right-0 z-[80] flex w-[88%] max-w-sm flex-col overflow-x-hidden overflow-y-hidden border-l border-white/10 bg-gradient-to-b from-ink-800 via-ink-900 to-ink-950 shadow-2xl shadow-black/60"
            >
              {/* decorative glows */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/40 blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sun-500/15 blur-[90px]" />

              {/* top bar */}
              <div className="relative flex items-center justify-between px-6 pb-4 pt-6">
                <Logo className="h-12" />
                <button
                  onClick={close}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20"
                >
                  <Icon name="X" className="h-5 w-5" />
                </button>
              </div>
              <div className="relative mx-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* links */}
              <motion.ul variants={list} initial="hidden" animate="show" className="no-scrollbar relative flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden px-4 py-4">
                {NAV.map((n, i) => (
                  <motion.li key={n.label} variants={item}>
                    {n.children ? (
                      <>
                        <button
                          onClick={() => setSub((v) => !v)}
                          aria-expanded={sub}
                          className="group flex w-full items-center gap-4 rounded-2xl px-3 py-2.5 text-left text-lg font-bold text-white/90 transition hover:bg-white/10"
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-400 transition group-hover:bg-sun-500 group-hover:text-ink-900">
                            <Icon name={n.icon} className="h-5 w-5" />
                          </span>
                          <span className="flex-1">{n.label}</span>
                          <Icon name="ChevronDown" className={`h-5 w-5 text-white/50 transition-transform duration-300 ${sub ? "rotate-180 text-sun-400" : ""}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {sub && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="ml-10 mt-1 space-y-1 border-l border-white/15 pl-4">
                                {n.children.map((c) => (
                                  <a
                                    key={c.label}
                                    href={c.href}
                                    {...linkProps(c.href)}
                                    onClick={close}
                                    className="block rounded-xl px-3 py-2.5 text-[16px] font-medium text-white/70 transition hover:bg-white/10 hover:text-sun-400"
                                  >
                                    {c.label}
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <a
                        href={n.href}
                        {...linkProps(n.href)}
                        onClick={close}
                        className="group flex items-center gap-4 rounded-2xl px-3 py-2.5 text-lg font-bold text-white/90 transition hover:bg-gradient-to-r hover:from-white/15 hover:to-transparent hover:text-white"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-sun-400 transition group-hover:bg-sun-500 group-hover:text-ink-900">
                            <Icon name={n.icon} className="h-5 w-5" />
                          </span>
                        <span className="flex-1">{n.label}</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-sun-500 opacity-0 transition group-hover:opacity-100" />
                      </a>
                    )}
                  </motion.li>
                ))}
              </motion.ul>

              {/* bottom actions */}
              <div className="relative space-y-3 border-t border-white/10 bg-ink-950/40 px-6 pb-6 pt-5 backdrop-blur">
                <a
                  href={waLink(WA.quote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="btn-shine flex w-full items-center justify-center gap-2 rounded-full bg-sun-500 px-6 py-3.5 font-bold text-ink-900 shadow-xl shadow-sun-500/25 transition hover:bg-sun-400"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Get a Quote
                </a>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:+91${SITE.phone}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    <Icon name="Phone" className="h-4 w-4 text-sun-400" /> Call
                  </a>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    <Icon name="Mail" className="h-4 w-4 text-sun-400" /> Email
                  </a>
                </div>
                <p className="pt-1 text-center text-xs text-white/40">{SITE.instagramHandle} · Bengaluru, India</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
