"use client";

import { ReactNode, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Scroll + entrance motion for the Aggressionsmanagement pages.
 * Markup opts in with attributes:
 *   data-reveal            fade + rise when scrolled into view
 *   data-reveal="split"    headline: lines slide up out of a mask
 *   data-reveal="media"    image: wipe up from the bottom, then slow parallax
 *   data-stagger           children rise one after another
 */
export default function AmMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let splits: SplitText[] = [];
    let cancelled = false;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el.querySelectorAll("[data-reveal], [data-stagger] > *"), {
          autoAlpha: 1,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = (t: Element) => ({
          trigger: t,
          start: "top 88%",
          once: true,
        });

        // Plain reveals
        el.querySelectorAll<HTMLElement>('[data-reveal=""], [data-reveal="up"]').forEach((t) => {
          gsap.fromTo(
            t,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              delay: Number(t.dataset.delay || 0),
              scrollTrigger: trigger(t),
            }
          );
          // Eyebrow rule draws in
          if (t.classList.contains("am-eyebrow")) {
            gsap.fromTo(
              t,
              { "--am-rule": 0 },
              { "--am-rule": 1, duration: 0.9, ease: "power3.out", scrollTrigger: trigger(t) }
            );
          }
        });

        // Staggered groups
        el.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
          gsap.fromTo(
            group.children,
            { autoAlpha: 0, y: 36 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.09,
              scrollTrigger: trigger(group),
            }
          );
        });

        // Images: wipe + settle, then parallax while scrolling past
        el.querySelectorAll<HTMLElement>('[data-reveal="media"]').forEach((m) => {
          const img = m.querySelector("img");
          gsap.set(m, { autoAlpha: 1 });
          const tl = gsap.timeline({ scrollTrigger: trigger(m) });
          tl.fromTo(
            m,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }
          );
          if (img) {
            tl.fromTo(img, { scale: 1.18 }, { scale: 1.06, duration: 1.6, ease: "expo.out" }, 0.1);
            gsap.fromTo(
              img,
              { yPercent: -3 },
              {
                yPercent: 3,
                ease: "none",
                scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true },
              }
            );
          }
        });

        // Headlines split into masked lines (after webfonts settle)
        const heads = el.querySelectorAll<HTMLElement>('[data-reveal="split"]');
        document.fonts.ready.then(() => {
          if (cancelled) return;
          ctx.add(() => {
            heads.forEach((h) => {
              const split = SplitText.create(h, { type: "lines", mask: "lines", linesClass: "am-split-line" });
              splits.push(split);
              gsap.set(h, { autoAlpha: 1 });
              gsap.fromTo(
                split.lines,
                { yPercent: 105 },
                {
                  yPercent: 0,
                  duration: 1.05,
                  ease: "power4.out",
                  stagger: 0.1,
                  delay: Number(h.dataset.delay || 0),
                  scrollTrigger: trigger(h),
                }
              );
            });
            ScrollTrigger.refresh();
          });
        });
      });
    }, el);

    return () => {
      cancelled = true;
      splits.forEach((s) => s.revert());
      splits = [];
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div ref={root} className="am">
      {children}
    </div>
  );
}
