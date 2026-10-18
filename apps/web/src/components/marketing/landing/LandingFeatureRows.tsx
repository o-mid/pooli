"use client";

import { Icons8Icon, type Icons8Name } from "@/components/icons/Icons8Icon";
import { StaggerItem, StaggerRoot } from "@/components/motion/Stagger";
import { TextReveal } from "@/components/motion/TextReveal";
import { useLocale, useT } from "@/i18n/LocaleProvider";

const rows: Array<{
  titleKey: "s1Title" | "s2Title" | "s3Title";
  bodyKey: "s1Body" | "s2Body" | "s3Body";
  icon: Icons8Name;
}> = [
  { titleKey: "s1Title", bodyKey: "s1Body", icon: "add-link" },
  { titleKey: "s2Title", bodyKey: "s2Body", icon: "share" },
  { titleKey: "s3Title", bodyKey: "s3Body", icon: "verified" },
];

export function LandingFeatureRows() {
  const m = useT().marketing;
  const { locale } = useLocale();
  const stepFmt = new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en", { minimumIntegerDigits: 2 });

  return (
    <section className="lp-region lp-features" id="how-it-works">
      <h2 className="lp-headline">
        <TextReveal text={m.steps.title} />
      </h2>
      <StaggerRoot className="lp-steps">
        {rows.map((row, index) => (
          <StaggerItem key={row.titleKey} className="lp-step">
            <div className="lp-step-head">
              <span className="lp-step-index">{stepFmt.format(index + 1)}</span>
              <span className="lp-step-icon" aria-hidden="true">
                <Icons8Icon name={row.icon} size="md" />
              </span>
            </div>
            <h3 className="lp-item-title">{m.steps[row.titleKey]}</h3>
            <p className="lp-body">{m.steps[row.bodyKey]}</p>
          </StaggerItem>
        ))}
      </StaggerRoot>
    </section>
  );
}
