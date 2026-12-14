import { useState } from 'react';

export default function SpecTabs({ specs }) {
  const [active, setActive] = useState(0);
  const tabs = specs.map((group, k) => ({
    t: group.t,
    sel: k === active ? 'true' : 'false',
    bg: k === active ? '#0B1B33' : '#fff',
    fg: k === active ? '#fff' : '#0B1B33',
    bd: k === active ? '#0B1B33' : '#CBD5E3',
    pick: () => setActive(k),
  }));
  const rows = specs[active].rows;

  return (
    <>
      <div role="tablist" aria-label="Specification groups" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
        {tabs.map((tb, tbIndex) => (
          <button key={tbIndex} role="tab" aria-selected={tb.sel} onClick={tb.pick} style={{ cursor: "pointer", font: "inherit", fontSize: "15px", fontWeight: "600", padding: "11px 18px", borderRadius: "999px", border: `1px solid ${tb.bd}`, background: tb.bg, color: tb.fg }}>
            {tb.t}
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ background: "#fff", border: "1px solid #E1E7F0", borderRadius: "16px", overflow: "hidden" }}>
        {rows.map((r, rIndex) => (
          <div key={rIndex} className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,260px) minmax(0,1fr)", gap: "24px", padding: "18px 28px", borderTop: "1px solid #EEF2F7" }}>
            <div style={{ fontSize: "15px", fontWeight: "700", color: "#0B1B33" }}>
              {r.k}
            </div>
            {' '}
            <div style={{ fontSize: "15px", lineHeight: "1.6", color: "#3A4A62" }}>
              {r.v}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
