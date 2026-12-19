"use client";
import { useEffect } from "react";

const COLORS = ["#ffc61a", "#ffe27a", "#8d58f7", "#a177ff", "#ffffff", "#ff9d2e"];
const COUNT = 18;

/** Confetti / sparkle burst at the pointer whenever a button or link is clicked. */
export default function ClickBurst() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const burst = (e) => {
      if (!e.target.closest?.("a, button")) return;
      const layer = document.createElement("div");
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden";
      document.body.appendChild(layer);

      let done = 0;
      for (let i = 0; i < COUNT; i++) {
        const p = document.createElement("span");
        const size = 6 + Math.random() * 8;
        const star = i % 3 === 0;
        p.style.cssText = `position:absolute;left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px;background:${COLORS[i % COLORS.length]};border-radius:${star ? "2px" : "50%"};will-change:transform,opacity`;
        layer.appendChild(p);

        const angle = (Math.PI * 2 * i) / COUNT + Math.random() * 0.5;
        const dist = 60 + Math.random() * 90;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        const anim = p.animate(
          [
            { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1 },
            { transform: `translate(${dx}px,${dy - 20}px) scale(1) rotate(${star ? 180 : 0}deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate(${dx * 1.1}px,${dy + 70}px) scale(0.2) rotate(${star ? 360 : 0}deg)`, opacity: 0 },
          ],
          { duration: 700 + Math.random() * 350, easing: "cubic-bezier(.2,.8,.3,1)", fill: "forwards" }
        );
        anim.onfinish = () => {
          if (++done === COUNT) layer.remove();
        };
      }
    };

    window.addEventListener("pointerdown", burst);
    return () => window.removeEventListener("pointerdown", burst);
  }, []);

  return null;
}
