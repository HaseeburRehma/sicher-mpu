import { ReactNode } from "react";
import AmMotion from "@/components/am/AmMotion";
import "./aggression.css";

export default function AggressionLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Lets the CSS hide reveal targets before GSAP runs (no flash). */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('am-js')" }} />
      <AmMotion>{children}</AmMotion>
    </>
  );
}
