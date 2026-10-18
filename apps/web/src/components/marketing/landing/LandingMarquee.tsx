"use client";

import { useT } from "@/i18n/LocaleProvider";

export function LandingMarquee() {
  const m = useT().marketing.marquee;
  const items = [m.instagram, m.telegram, m.whatsapp, m.tron, m.bsc];

  return (
    <div className="lp-marquee">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="lp-marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <span className="lp-marquee-group" key={copy}>
            {items.map((item) => (
              <span key={`${copy}-${item}`}>{item}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
