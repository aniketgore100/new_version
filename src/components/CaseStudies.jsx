import { useEffect, useState } from 'react';
import { stories } from '../data/home.js';

export default function CaseStudies() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = stories.length;

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(timer);
  }, [paused, count]);

  const csx = -100 * index + '%';
  const csLabel = 'Case study ' + (index + 1) + ' of ' + count;
  const csDots = stories.map((s, k) => ({ label: 'Show case study ' + (k + 1), w: k === index ? '24px' : '8px', bg: k === index ? '#1F80FF' : '#B9CBE3', pick: () => setIndex(k) }));
  const csPrev = () => setIndex((i) => (i - 1 + count) % count);
  const csNext = () => setIndex((i) => (i + 1) % count);
  const csPause = () => setPaused(true);
  const csResume = () => setPaused(false);

  return (
    <>
      <div style={{ position: "relative" }} onMouseEnter={csPause} onMouseLeave={csResume}>
        <div style={{ overflow: "hidden", borderRadius: "20px", boxShadow: "0 20px 50px rgba(11,27,51,.18)" }}>
          <div style={{ display: "flex", transition: "transform .6s cubic-bezier(.2,.7,.2,1)", transform: `translateX(${csx})` }}>
            {stories.map((fc, fcIndex) => (
              <div key={fcIndex} className="stack-m" style={{ flex: "0 0 100%", display: "grid", gridTemplateColumns: "minmax(0,5fr) minmax(0,7fr)", background: "#0B1B33", color: "#fff" }}>
                <div style={{ position: "relative", minHeight: "540px", background: `url(${fc.img}) ${fc.pos}/cover no-repeat` }}>
                  {fc.stat && (
                    <div style={{ position: "absolute", top: "20px", left: "20px", background: "#1F80FF", borderRadius: "14px", padding: "14px 18px", boxShadow: "0 8px 24px rgba(31,128,255,.4)" }}>
                      <div style={{ fontSize: "40px", fontWeight: "800", letterSpacing: "-0.03em", lineHeight: "1" }}>
                        {fc.stat}
                      </div>
                      <div style={{ fontSize: "13px", fontWeight: "600", marginTop: "4px" }}>
                        {fc.statl}
                      </div>
                    </div>
                  )}
                  {' '}
                  <div style={{ position: "absolute", left: "20px", bottom: "20px", background: "rgba(11,27,51,.82)", backdropFilter: "blur(6px)", borderRadius: "12px", padding: "12px 16px", fontSize: "13px", lineHeight: "1.5" }}>
                    <div style={{ fontWeight: "700" }}>
                      {fc.cap}
                    </div>
                    <div style={{ color: "#B9CCE8" }}>
                      {fc.sub}
                    </div>
                  </div>
                </div>
                {' '}
                <div style={{ padding: "44px 48px", display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#8DB8FF" }}>
                    {fc.tag}
                  </div>
                  {' '}
                  <h3 style={{ fontSize: "30px", lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "800", margin: "12px 0 16px" }}>
                    {fc.h}
                  </h3>
                  {' '}
                  <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#C9D7EC", margin: "0 0 24px" }}>
                    {fc.intro}
                  </p>
                  {' '}
                  <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "18px", marginBottom: "28px" }}>
                    <div style={{ borderTop: "2px solid #1F80FF", paddingTop: "12px" }}>
                      <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "6px" }}>
                        The Challenge
                      </div>
                      <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#B9CCE8" }}>
                        {fc.ch}
                      </div>
                    </div>
                    {' '}
                    <div style={{ borderTop: "2px solid #1F80FF", paddingTop: "12px" }}>
                      <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "6px" }}>
                        The Solution
                      </div>
                      <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#B9CCE8" }}>
                        {fc.so}
                      </div>
                    </div>
                    {' '}
                    <div style={{ borderTop: "2px solid #1F80FF", paddingTop: "12px" }}>
                      <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "6px" }}>
                        The Result
                      </div>
                      <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#B9CCE8" }}>
                        {fc.re}
                      </div>
                    </div>
                  </div>
                  {' '}
                  <div style={{ background: "rgba(31,128,255,.12)", border: "1px solid #2A4C82", borderRadius: "12px", padding: "16px 18px", fontSize: "14px", lineHeight: "1.55", color: "#DCE7F7", marginBottom: "28px" }}>
                    <b style={{ color: "#fff" }}>
                      {fc.nt}
                    </b>
                    {' '}
                    {fc.nd}
                  </div>
                  {' '}
                  <a href="#" style={{ marginTop: "auto", alignSelf: "flex-start", background: "#1F80FF", color: "#fff", fontWeight: "600", fontSize: "15px", padding: "12px 22px", borderRadius: "10px" }}>
                    {fc.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
        {' '}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "18px 0 20px" }}>
          <div style={{ fontSize: "14px", fontWeight: "600", color: "#51627A" }}>
            {csLabel}
          </div>
          {' '}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={csPrev} aria-label="Previous case study" style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1px solid #CBD5E3", background: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B1B33" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            {' '}
            {csDots.map((d, dIndex) => (
              <button key={dIndex} onClick={d.pick} aria-label={d.label} style={{ height: "8px", borderRadius: "999px", border: "0", padding: "0", cursor: "pointer", transition: "all .3s", width: d.w, background: d.bg }} />
            ))}
            {' '}
            <button onClick={csNext} aria-label="Next case study" style={{ width: "40px", height: "40px", borderRadius: "50%", border: "0", background: "#1F80FF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
