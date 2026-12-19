import { SITE, WA, waLink } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";
import Icon from "./Icon";

const base =
  "group relative grid h-14 w-14 place-items-center rounded-full text-white shadow-xl shadow-black/30 transition-transform duration-300 hover:scale-110";

// A hover label that slides out to the left of the button.
function Label({ children }) {
  return (
    <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink-900/95 px-3.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 max-sm:hidden translate-x-2">
      {children}
    </span>
  );
}

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3">
      <a
        href={`tel:+91${SITE.phone}`}
        aria-label={`Call us on ${SITE.phone}`}
        className={`${base} bg-gradient-to-br from-brand-500 to-brand-700 shadow-brand-600/40`}
      >
        <Icon name="Phone" className="h-6 w-6" />
        <Label>Call Us</Label>
      </a>

      <a
        href={waLink(WA.general)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={`${base} animate-pulse-ring bg-[#25d366]`}
      >
        <WhatsAppIcon className="h-8 w-8" />
        <Label>WhatsApp</Label>
      </a>
    </div>
  );
}
