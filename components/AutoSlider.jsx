"use client";
import { useEffect, useRef } from "react";

/**
 * Endless horizontal slider that auto-scrolls but can be swiped / dragged by the user.
 *
 * `children` must be THREE identical sets of items rendered back to back. We keep scrollLeft inside
 * the middle set and silently jump by one set-width whenever it leaves it, so it loops forever in
 * both directions. Auto-scroll pauses while the user touches, drags, hovers or wheels, and resumes
 * `resumeAfter` ms later.
 */
export default function AutoSlider({ children, speed = 50, resumeAfter = 2200, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let S = 0; // width of one set
    let pos = 0; // float scroll position (scrollLeft may round to integers)
    let raf = 0;
    let last = performance.now();
    let hovering = false;
    let touching = false;
    let dragging = false;
    let inView = true;
    let resumeAt = 0;
    let dragStartX = 0;
    let dragStartScroll = 0;

    const bump = () => { resumeAt = performance.now() + resumeAfter; };
    const paused = () => hovering || touching || dragging || performance.now() < resumeAt;

    const measure = () => {
      S = el.scrollWidth / 3;
      if (S) {
        el.scrollLeft = Math.min(Math.max(el.scrollLeft, S), 2 * S - 1);
        pos = el.scrollLeft;
      }
    };
    measure();
    if (S) { el.scrollLeft = S; pos = S; }

    // keep the visible window inside the middle set (identical content, so the jump is invisible)
    const wrap = () => {
      if (!S) return;
      if (el.scrollLeft >= 2 * S) el.scrollLeft -= S;
      else if (el.scrollLeft < S) el.scrollLeft += S;
    };

    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!S || !inView || reduceMotion) return;
      if (paused()) { pos = el.scrollLeft; return; }
      pos += speed * dt;
      if (pos >= 2 * S) pos -= S;
      el.scrollLeft = pos;
    };
    raf = requestAnimationFrame(tick);

    const onScroll = () => wrap();
    const onTouchStart = () => { touching = true; };
    const onTouchEnd = () => { touching = false; bump(); };
    const onWheel = () => bump();
    const onEnter = () => { hovering = true; };
    const onLeave = () => { hovering = false; bump(); };
    const onDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartScroll = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => { if (dragging) el.scrollLeft = dragStartScroll - (e.clientX - dragStartX); };
    const onUp = () => { if (dragging) { dragging = false; bump(); } };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0 });
    io.observe(el);
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [speed, resumeAfter]);

  return (
    <div
      ref={ref}
      className={`no-scrollbar cursor-grab select-none overflow-x-auto overscroll-x-contain active:cursor-grabbing ${className}`}
    >
      <div className="flex w-max items-stretch">{children}</div>
    </div>
  );
}
