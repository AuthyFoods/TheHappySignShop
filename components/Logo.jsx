import Image from "next/image";

// Full brand logo (wordmark + smiley). The artwork is a light-on-dark version, so it is meant for the
// navy header / footer. Size it with the `className` height (e.g. "h-12"); width follows automatically.
export default function Logo({ className = "h-12 sm:h-14" }) {
  return (
    <Image
      src="/logo.png"
      alt="The Happy Signshop"
      width={900}
      height={434}
      priority
      className={`w-auto ${className}`}
    />
  );
}
