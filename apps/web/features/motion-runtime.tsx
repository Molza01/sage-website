"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function MotionRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    let active = true;
    let revision = 0;
    let dispose: (() => void) | undefined;
    const preferences = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 960px) and (pointer: fine)");
    const cancel = () => {
      dispose?.();
      dispose = undefined;
    };

    async function start() {
      const attempt = ++revision;
      cancel();
      if (!active || preferences.matches || !desktop.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (!active || attempt !== revision || preferences.matches || !desktop.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(min-width: 960px) and (pointer: fine)", () => {
        const connection = navigator as Navigator & { connection?: { saveData?: boolean } };
        let closeSmooth: (() => void) | undefined;
        let current = true;
        if (!connection.connection?.saveData && (navigator.hardwareConcurrency || 4) >= 4) {
          void import("lenis").then(({ default: Lenis }) => {
            if (!active || !current || attempt !== revision || preferences.matches) return;
            const lenis = new Lenis({ smoothWheel: true, stopInertiaOnNavigate: true });
            const tick = (seconds: number) => lenis.raf(seconds * 1000);
            const update = () => ScrollTrigger.update();
            const prevent = () => document.documentElement.classList.contains("menu-is-open") ? lenis.stop() : lenis.start();
            const observer = new MutationObserver(prevent);
            observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
            lenis.on("scroll", update);
            gsap.ticker.add(tick);
            closeSmooth = () => {
              observer.disconnect();
              gsap.ticker.remove(tick);
              lenis.off("scroll", update);
              lenis.destroy();
            };
          }).catch(() => {});
        }
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((image) => {
          gsap.fromTo(image, { yPercent: -3, scale: 1.08 }, {
            yPercent: 3, scale: 1.08, ease: "none",
            scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        const timeline = document.querySelector(".methodology-track");
        if (timeline) {
          gsap.fromTo(".methodology-progress", { scaleX: 0 }, {
            scaleX: 1, ease: "none", scrollTrigger: { trigger: timeline, start: "top 85%", end: "bottom 48%", scrub: true },
          });
        }
        return () => { current = false; closeSmooth?.(); };
      });

      const animations = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal], [data-image-reveal]").forEach((element) => {
          if (element.getBoundingClientRect().top < innerHeight) return;
          gsap.from(element, {
            autoAlpha: 0, y: 22, duration: 0.7, clearProps: "opacity,visibility,transform",
            ease: "power2.out", scrollTrigger: { trigger: element, start: "top 91%", once: true },
          });
        });
        const heartMind = document.querySelector(".philosophy-visual");
        if (heartMind && heartMind.getBoundingClientRect().top > innerHeight) {
          gsap.from(".philosophy-connector", {
            strokeDasharray: "1", strokeDashoffset: 1, duration: 1.25,
            scrollTrigger: { trigger: heartMind, start: "top 85%", once: true },
          });
        }
      });
      dispose = () => { animations.revert(); media.revert(); };
    }
    const run = () => { void start().catch(cancel); };
    if (desktop.matches) window.addEventListener("scroll", run, { passive: true, once: true });
    preferences.addEventListener("change", run);
    desktop.addEventListener("change", run);
    return () => {
      active = false;
      window.removeEventListener("scroll", run);
      preferences.removeEventListener("change", run);
      desktop.removeEventListener("change", run);
      cancel();
    };
  }, [pathname]);

  return null;
}
