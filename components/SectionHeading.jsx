import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, accent, sub, align = "center", dark = false }) {
  return (
    <Reveal className={`${align === "center" ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <span
          className={`mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${
            dark ? "bg-white/10 text-sun-400" : "bg-brand-100 text-brand-700"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl ${dark ? "text-white" : "text-ink-900"}`}>
        {title} {accent && <span className={dark ? "text-gradient-sun" : "text-gradient-brand"}>{accent}</span>}
      </h2>
      {sub && <p className={`mt-4 text-[18px] font-semibold sm:text-xl ${dark ? "text-white/75" : "text-ink-800/75"}`}>{sub}</p>}
    </Reveal>
  );
}
