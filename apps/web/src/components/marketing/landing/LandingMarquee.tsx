"use client";

import { useT } from "@/i18n/LocaleProvider";

/** One group must be wider than a wide desktop so the -50% loop never shows a gap. */
const LOOP = 16;

export function LandingMarquee() {
  const m = useT().marketing.marquee;
  const items = [m.instagram, m.telegram, m.whatsapp, m.tron, m.bsc];
  const sequence = Array.from({ length: LOOP }, () => items).flat();

  return (
    <div className="lp-marquee">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="lp-marquee-static" aria-hidden="true">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="lp-marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="lp-marquee-group" key={copy}>
            {sequence.map((item, index) => (
              <span key={`${copy}-${index}`}>{item}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
