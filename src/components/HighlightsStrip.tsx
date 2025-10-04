const highlights = [
  {
    label: 'Pharma 4.0 TAM (2025)',
    value: '$19.64B',
    note: 'PlutoxAI rides 19.2% CAGR toward $81.2B by 2034'
  },
  {
    label: 'APQR Efficiency Gain',
    value: '80% less manual effort',
    note: 'PlutoxAI automation unlocks ~50% QA savings'
  },
  {
    label: 'Active Deals',
    value: '1 signed - 5 pilots',
    note: 'Microlabs live, PlutoxAI pilots spanning regions'
  },
  {
    label: 'Seed Round',
    value: '$1M raising',
    note: 'Fueling PlutoxAI tech, GTM, and compliance content'
  }
];

const HighlightsStrip = () => {
  return (
    <section className="highlights-strip">
      {highlights.map((item) => (
        <article key={item.label}>
          <h4>{item.label}</h4>
          <p className="value">{item.value}</p>
          <p className="note">{item.note}</p>
        </article>
      ))}
    </section>
  );
};

export default HighlightsStrip;
