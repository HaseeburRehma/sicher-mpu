"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";

// FAQ accordion — Figma shows items open with "−"; closed items show "+".
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<boolean[]>(() => items.map(() => true));
  const panels = useRef<(HTMLDivElement | null)[]>([]);

  function toggle(i: number) {
    const el = panels.current[i];
    const next = !open[i];
    setOpen((o) => o.map((v, j) => (j === i ? next : v)));
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(el, {
      height: next ? "auto" : 0,
      autoAlpha: next ? 1 : 0,
      duration: reduce ? 0 : 0.45,
      ease: "power3.inOut",
    });
  }

  return (
    <div data-stagger="">
      {items.map((it, i) => (
        <div className="am-faq-item" key={it.q}>
          <button
            type="button"
            className="am-faq-q"
            aria-expanded={open[i]}
            aria-controls={`am-faq-${i}`}
            onClick={() => toggle(i)}
          >
            <span>{it.q}</span>
            <span className="tog" aria-hidden>
              {open[i] ? "−" : "+"}
            </span>
          </button>
          <div
            className="am-faq-a"
            id={`am-faq-${i}`}
            role="region"
            ref={(el) => {
              panels.current[i] = el;
            }}
          >
            <p>{it.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
