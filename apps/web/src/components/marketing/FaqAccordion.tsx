type Item = { q: string; a: string };

/** Native disclosure. Open/close motion is CSS on the chevron and answer, not a row stagger. */
export function FaqAccordion({ items }: { items: Item[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.q} className="faq-item">
          <summary className="faq-summary">{item.q}</summary>
          <div className="faq-answer-wrap">
            <p className="faq-answer">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
