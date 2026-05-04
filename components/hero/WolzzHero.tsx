"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroBadge } from "./HeroBadge";
import { HeroHeadline } from "./HeroHeadline";
import { HeroSubcopy } from "./HeroSubcopy";
import { HeroCtas } from "./HeroCtas";
import { HeroWolfPanel } from "./HeroWolfPanel";
import { HeroStatsBar } from "./HeroStatsBar";
import { HeroTechStrip } from "./HeroTechStrip";
import { HeroServicesGrid } from "./HeroServicesGrid";
import { HeroTeam } from "./HeroTeam";
import { HeroSiteCta } from "./HeroSiteCta";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WolzzHero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-hero-reveal]"), {
        y: 48,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from(q("[data-hero-float]"), {
        y: 24,
        opacity: 0,
        scale: 0.96,
        duration: 1.2,
        delay: 0.15,
        ease: "power3.out",
      });
      gsap.to(q("[data-hero-glow]"), {
        opacity: 0.55,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      q("[data-service-card]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
      q("[data-stat-card]").forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
          y: 30,
          opacity: 0,
          duration: 0.65,
          delay: i * 0.06,
          ease: "power2.out",
        });
      });
      q("[data-team-card]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
        });
      });
      q("[data-site-cta]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative mx-auto box-border w-full min-w-0 max-w-7xl px-4 pb-24 pt-28 text-white sm:px-6 sm:pb-28 sm:pt-32 lg:px-8 lg:pb-32 lg:pt-36"
    >
      <div className="grid min-w-0 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-8 items-center">
        <div className="min-w-0 lg:pl-8">
          <div data-hero-reveal>
            <HeroBadge />
          </div>
          <div data-hero-reveal>
            <HeroHeadline />
          </div>
          <div data-hero-reveal>
            <HeroSubcopy />
          </div>
          <div data-hero-reveal>
            <HeroCtas />
          </div>
        </div>
        <div data-hero-float className="relative min-w-0">
          <div
            data-hero-glow
            className="pointer-events-none absolute -inset-10 opacity-30 bg-[radial-gradient(circle_at_50%_40%,_rgba(47,107,255,0.5),_transparent_55%)] blur-3xl"
          />
          <HeroWolfPanel />
        </div>
      </div>
      <HeroStatsBar />
      <div data-hero-reveal>
        <HeroTechStrip />
      </div>
      <HeroServicesGrid />
      <HeroTeam />
      <HeroSiteCta />
    </section>
  );
}
