"use client";

import type { MouseEvent } from "react";
import { CheckoutDemo } from "@/components/marketing/CheckoutDemo";
import { LandingPrimaryCta } from "@/components/marketing/landing/LandingPrimaryCta";
import { BlurText } from "@/components/motion/BlurText";
import { SlideIn } from "@/components/motion/SlideIn";
import { useT } from "@/i18n/LocaleProvider";

function scrollToHowItWorks(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const el = document.getElementById("how-it-works");
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export function LandingHero() {
  const m = useT().marketing;

  return (
    <section className="lp-hero" id="top">
      <div className="lp-hero-grid" aria-hidden="true" />
      <div className="lp-hero-fade" aria-hidden="true" />

      <div className="lp-hero-inner">
        <div className="lp-hero-copy">
          <p className="lp-caption">{m.hero.eyebrow}</p>
          <h1 className="lp-title">
            <BlurText text={m.hero.h1} />
          </h1>
          <SlideIn trigger="load" delay={0.12}>
            <p className="lp-body">{m.hero.sub}</p>
          </SlideIn>
          <SlideIn trigger="load" delay={0.2} className="lp-actions">
            <LandingPrimaryCta href="/register">{m.hero.ctaPrimary}</LandingPrimaryCta>
            <a className="btn btn-ghost" href="#how-it-works" onClick={scrollToHowItWorks}>
              {m.hero.ctaSecondary}
            </a>
          </SlideIn>
          <SlideIn trigger="load" delay={0.28} className="lp-hero-notes">
            <p className="lp-footnote">{m.builtFor.line1}</p>
            <p className="lp-footnote">{m.builtFor.line2}</p>
          </SlideIn>
        </div>
        <div className="lp-hero-visual">
          <CheckoutDemo label={m.hero.demoLabel} />
        </div>
      </div>
    </section>
  );
}
