import { useState } from 'react';
import SmartLink from '../components/SmartLink.jsx';
import { industries } from '../data/home.js';

export default function IndustryAccordion() {
  const [active, setActive] = useState(0);
  const view = industries.map((x, k) => {
    const on = k === active;
    return { ...x, alt: x.n, f: on ? '5 1 0' : '1 1 0', op: on ? '1' : '0', vop: on ? '0' : '1', iop: on ? '1' : '0.25', on: () => setActive(k) };
  });

  return (
    <>
      <div className="acc" style={{ display: "flex", gap: "10px", height: "460px" }}>
        {view.map((i, iIndex) => (
          <SmartLink key={iIndex} href={i.href} onMouseEnter={i.on} onFocus={i.on} style={{ flex: i.f, position: "relative", overflow: "hidden", borderRadius: "18px", minWidth: "0", transition: "flex .55s ease", background: i.bg, color: "#fff", display: "block" }}>
            <img src={i.img} alt={i.alt} style={{ position: "absolute", right: "7%", top: "9%", height: "58%", maxWidth: "62%", objectFit: "contain", transition: "opacity .45s ease", opacity: i.iop, filter: "drop-shadow(0 18px 30px rgba(0,0,0,.35))" }} />
            {' '}
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(6,16,32,0) 35%,rgba(6,16,32,.7))" }} />
            {' '}
            <div style={{ position: "absolute", left: "30px", right: "30px", bottom: "28px", opacity: i.op, transition: "opacity .35s ease", minWidth: "340px" }}>
              <div style={{ fontSize: "13px", fontWeight: "600", color: "#BFD8FF" }}>
                {i.n}
              </div>
              {' '}
              <div style={{ fontSize: "30px", fontWeight: "800", letterSpacing: "-0.02em", marginTop: "4px" }}>
                {i.t}
              </div>
              {' '}
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#D5E2F3", maxWidth: "440px", margin: "8px 0 14px" }}>
                {i.d}
              </div>
              {' '}
              <span style={{ fontWeight: "600", fontSize: "15px" }}>
                Explore Solution →
              </span>
            </div>
            {' '}
            <div style={{ position: "absolute", left: "50%", bottom: "28px", transform: "translateX(-50%) rotate(180deg)", writingMode: "vertical-rl", fontWeight: "700", fontSize: "16px", whiteSpace: "nowrap", opacity: i.vop, transition: "opacity .35s ease" }}>
              {i.t}
            </div>
          </SmartLink>
        ))}
      </div>
    </>
  );
}
