"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts a number up from 0 to its target when scrolled into view. The value may carry a
 * non-numeric prefix/suffix (e.g. "25+", "₹4k", "∞") — those are preserved and only the
 * numeric part animates. Respects prefers-reduced-motion.
 */
export default function CountUp({ value, duration = 1400, className = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => String(value));

  useEffect(() => {
    const raw = String(value);
    const match = raw.match(/-?\d[\d,]*\.?\d*/);
    // No number to animate (e.g. "∞") — just show it.
    if (!match) {
      setDisplay(raw);
      return;
    }
    const numStr = match[0].replace(/,/g, "");
    const target = parseFloat(numStr);
    const decimals = (numStr.split(".")[1] || "").length;
    const prefix = raw.slice(0, match.index);
    const suffix = raw.slice(match.index + match[0].length);

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(raw);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let started = false;
    let rafId;
    const format = (n) =>
      prefix + n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;

    setDisplay(format(0));

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        setDisplay(format(target * eased));
        if (p < 1) rafId = requestAnimationFrame(tick);
        else setDisplay(format(target));
      };
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            run();
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
