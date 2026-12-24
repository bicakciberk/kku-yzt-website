import { useEffect } from "react";

/** Progressive enhancement: content stays visible without JavaScript or motion. */
export function SiteMotion() {
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet<Element>();
    const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!preference.matches) entry.target.classList.add("motion-enter");
        observer?.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" }) : null;
    const scan = () => {
      main.querySelectorAll("section").forEach((section) => {
        if (seen.has(section)) return;
        seen.add(section);
        if (!preference.matches) observer?.observe(section);
      });
      main.querySelectorAll("article, .resource-card, .work-card, .timeline-card, .yzt-card-preview, aside[aria-labelledby], section > .rounded-lg.border:not(.overflow-hidden)")
        .forEach((card) => card.classList.add("motion-card"));
    };
    const disableMotion = () => {
      if (preference.matches) {
        observer?.disconnect();
        main.querySelectorAll(".motion-enter").forEach((section) => section.classList.remove("motion-enter"));
      }
    };
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(main, { childList: true, subtree: true });
    preference.addEventListener("change", disableMotion);
    return () => {
      observer?.disconnect();
      mutations.disconnect();
      preference.removeEventListener("change", disableMotion);
    };
  }, []);
  return null;
}