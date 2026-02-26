"use client";

import { useEffect } from "react";

export default function NavbarScrollBlur() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".head-out");
    if (!header) return;

    const fixedClasses = [
      "bg-white/70",
      "backdrop-blur-[10px]",
      "backdrop-saturate-[140%]",
      "border-b-slate-900/10",
      "shadow-[0_8px_24px_rgba(15,23,42,0.08)]",
    ];

    const onScroll = () => {
      if (window.scrollY > 10) {
        header.classList.add("fixed", ...fixedClasses);
      } else {
        header.classList.remove("fixed", ...fixedClasses);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
