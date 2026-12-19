import Image from "next/image";

export default function Logo({ dark = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/logo-mark.png" alt="" width={271} height={256} priority className="h-10 w-auto" />
      <span className={`text-[15px] font-extrabold leading-[1.05] tracking-tight ${dark ? "text-white" : "text-ink-900"}`}>
        The Happy
        <br />
        Signshop
      </span>
    </span>
  );
}
