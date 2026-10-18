"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { Icons8Icon } from "@/components/icons/Icons8Icon";
import { LandingBenefits } from "@/components/marketing/landing/LandingBenefits";
import { LandingCtaBand } from "@/components/marketing/landing/LandingCtaBand";
import { LandingFeatureRows } from "@/components/marketing/landing/LandingFeatureRows";
import { LandingHero } from "@/components/marketing/landing/LandingHero";
import { LandingMarquee } from "@/components/marketing/landing/LandingMarquee";
import { LandingPrimaryCta } from "@/components/marketing/landing/LandingPrimaryCta";
import { TextReveal } from "@/components/motion/TextReveal";
import { useT } from "@/i18n/LocaleProvider";

export function LandingContent() {
  const m = useT().marketing;
  const painLines = [m.problem.p1, m.problem.p2, m.problem.p3];

  return (
    <div className="lp-page">
      <LandingHero />
      <LandingMarquee />

      <div className="lp-sections">
        <section className="lp-region lp-region-surface lp-problem">
          <h2 className="lp-headline">
            <TextReveal text={m.problem.title} />
          </h2>
          <ul className="lp-pain-list">
            {painLines.map((line, i) => (
              <li key={line} className="lp-pain-line" style={{ "--lp-stagger": i } as CSSProperties}>
                {line}
              </li>
            ))}
          </ul>
        </section>

        <LandingFeatureRows />
        <LandingBenefits />

        <section className="lp-region lp-region-surface lp-draft" id="draft-reminders">
          <h2 className="lp-headline">
            <TextReveal text={m.draftReminders.title} />
          </h2>
          <p className="lp-body">{m.draftReminders.sub}</p>
          <p className="draft-safety lp-footnote">{m.draftReminders.safety}</p>
          <div className="lp-actions">
            <LandingPrimaryCta href="/register">{m.draftReminders.cta}</LandingPrimaryCta>
            <Link className="btn btn-ghost" href="/claude">{m.draftReminders.more}</Link>
          </div>
        </section>

        <section className="lp-region lp-region-surface lp-trust" id="security">
          <div className="lp-trust-icon" aria-hidden="true">
            <Icons8Icon name="verified" size="lg" />
          </div>
          <h2 className="lp-headline">
            <TextReveal text={m.nonCustodial.title} />
          </h2>
          <p className="lp-body">{m.nonCustodial.body}</p>
          <p>
            <Link className="lp-trust-link" href="/security">{m.nonCustodial.link}</Link>
          </p>
        </section>

        <section className="lp-region lp-faq-section">
          <h2 className="lp-headline">
            <TextReveal text={m.faqLanding.title} />
          </h2>
          <FaqAccordion items={m.faqLanding.items} />
          <p className="lp-footnote">
            <Link href="/faq">{m.faqLanding.viewAll}</Link>
          </p>
        </section>

        <LandingCtaBand />
      </div>
    </div>
  );
}
