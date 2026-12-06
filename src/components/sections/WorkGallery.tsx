"use client";

import { useEffect, useState } from "react";
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";

/** The canvas can't read CSS variables, so pass it the theme's resolved colours (and repaint on theme change). */
function useThemeInk() {
  const [ink, setInk] = useState({ title: "#F4F6EC", caption: "rgba(244,246,236,0.62)" });
  useEffect(() => {
    const read = () => {
      const s = getComputedStyle(document.documentElement);
      const title = s.getPropertyValue("--text").trim() || "#F4F6EC";
      const muted = s.getPropertyValue("--muted").trim() || "rgba(244,246,236,0.62)";
      setInk((prev) => (prev.title === title && prev.caption === muted ? prev : { title, caption: muted }));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return ink;
}

export function WorkGallery({ items }: { items: ArcItem[] }) {
  const ink = useThemeInk();
  return (
    <ArcGallery
      items={items}
      scrollDriven
      top="3.5rem"
      accent={ink.title}
      ink={ink.caption}
      titleWeight={500}
      captionWeight={400}
      cursor={
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--text)] text-[12px] font-semibold text-[var(--page-bg)] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
          View
        </span>
      }
    >
      <div className="absolute inset-x-0 top-0 px-6 sm:px-12 lg:px-24 pt-[7svh]">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.025em] text-[var(--text)]">
            Projects.{" "}
            <span className="text-[var(--muted)] [@media(pointer:coarse)]:hidden">Scroll or drag.</span>
            <span className="hidden text-[var(--muted)] [@media(pointer:coarse)]:inline">Swipe to browse.</span>
          </h1>
        </div>
      </div>
    </ArcGallery>
  );
}
