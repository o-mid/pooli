"use client";

import { LandingPrimaryCta } from "@/components/marketing/landing/LandingPrimaryCta";
import { SlideIn } from "@/components/motion/SlideIn";
import { TextReveal } from "@/components/motion/TextReveal";
import { useT } from "@/i18n/LocaleProvider";
import { siteConfig } from "@/lib/site";

export function LandingCtaBand() {
  const m = useT().marketing;

  return (
    <SlideIn duration={0.4}>
      <section className="lp-cta-band" id="cta">
        <h2 className="lp-headline">
          <TextReveal text={m.finalCta.title} />
        </h2>
        <p className="lp-body">{m.finalCta.sub}</p>
        <LandingPrimaryCta href="/register">{m.finalCta.button}</LandingPrimaryCta>
        <p className="lp-footnote">{m.earlyAccess.body}</p>
        <p className="lp-footnote">
          {m.earlyAccess.questions}{" "}
          <a className="mono-ltr" href={`mailto:${siteConfig.contact.support}`}>
            {siteConfig.contact.support}
          </a>
        </p>
      </section>
    </SlideIn>
  );
}
