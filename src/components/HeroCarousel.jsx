import { useEffect, useState } from 'react';
import { slides } from '../data/home.js';

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 4000);
    return () => clearInterval(timer);
  }, [paused, count]);

  const cur = slides[index];
  const view = slides.map((s, k) => ({ ...s, alt: s.name, op: k === index ? '1' : '0', tf: k === index ? 'scale(1)' : 'scale(0.96)' }));
  const dots = slides.map((s, k) => ({ label: 'Show ' + s.name, w: k === index ? '24px' : '8px', bg: k === index ? '#1F80FF' : '#B9CBE3', pick: () => setIndex(k) }));
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);
  const pause = () => setPaused(true);
  const resume = () => setPaused(false);

  return (
    <>
      <div onMouseEnter={pause} onMouseLeave={resume} style={{ position: "relative", height: "460px", borderRadius: "24px", overflow: "hidden", background: "radial-gradient(120% 90% at 70% 20%,#FFFFFF 0%,#E6F0FF 45%,#CFE2FF 100%)", boxShadow: "0 30px 60px rgba(11,27,51,.12)" }}>
        {view.map((s, sIndex) => (
          <div key={sIndex} style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 48px 100px", transition: "opacity .8s ease,transform .8s ease", opacity: s.op, transform: s.tf }}>
            <img src={s.img} alt={s.alt} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", filter: "drop-shadow(0 24px 28px rgba(11,27,51,.22))" }} />
          </div>
        ))}
        {' '}
        <div style={{ position: "absolute", left: "20px", right: "20px", bottom: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", background: "rgba(255,255,255,.88)", borderRadius: "16px", padding: "14px 18px", boxShadow: "0 10px 30px rgba(11,27,51,.10)" }}>
          <div>
            <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
              {cur.tag}
            </div>
            <div style={{ fontSize: "18px", fontWeight: "700", color: "#0B1B33", marginTop: "2px" }}>
              {cur.name}
            </div>
          </div>
          {' '}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button onClick={prev} aria-label="Previous slide" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "1px solid #CBD5E3", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B1B33" strokeWidth="2.2" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            {' '}
            {dots.map((d, dIndex) => (
              <button key={dIndex} onClick={d.pick} aria-label={d.label} style={{ height: "8px", borderRadius: "999px", border: "0", padding: "0", cursor: "pointer", transition: "all .3s", width: d.w, background: d.bg }} />
            ))}
            {' '}
            <button onClick={next} aria-label="Next slide" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "1px solid #CBD5E3", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B1B33" strokeWidth="2.2" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
