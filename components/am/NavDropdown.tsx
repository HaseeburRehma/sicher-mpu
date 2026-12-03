"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { amBranchen, amOverview, amPages } from "@/lib/aggression";

const items = [
  { href: amOverview.href, label: "Übersicht", sub: "Alle Angebote im Überblick" },
  ...amPages.map((p) => ({ href: p.href, label: p.label, sub: p.teaser })),
  { href: amBranchen.href, label: amBranchen.label, sub: "Behörden, Klinik, Pflege, Nahverkehr" },
];

// Header item "Aggressionsmanagement ▾" — Figma node 4367:1103.
// Opens on hover, click or keyboard focus; closes on Escape / outside click / route change.
export default function NavDropdown() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const inSection = items.some((i) => i.href === pathname);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) hoverOpened.current = false;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Mouse hover opens it; a click right after that hover must not close it again.
  const hoverOpened = useRef(false);
  const show = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    if (!open) hoverOpened.current = true;
    setOpen(true);
  };
  const hide = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      ref={ref}
      className={`nav-dd${open ? " open" : ""}`}
      onPointerEnter={show}
      onPointerLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        type="button"
        className={`nav-link nav-dd-trigger${inSection || open ? " active" : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          if (hoverOpened.current) {
            hoverOpened.current = false;
            setOpen(true);
          } else setOpen((v) => !v);
        }}
      >
        Aggressionsmanagement
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
          <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="nav-dd-panel" role="menu">
        {items.map((i) => (
          <Link
            key={i.href}
            href={i.href}
            role="menuitem"
            className={`nav-dd-item${pathname === i.href ? " current" : ""}`}
            tabIndex={open ? 0 : -1}
          >
            <span className="t">{i.label}</span>
            <span className="s">{i.sub}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
