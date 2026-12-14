import { useState } from 'react';
import SmartLink from '../components/SmartLink.jsx';
import { menuCats } from '../data/navigation.js';

export default function Header() {
  const [menuOn, setMenuOn] = useState(false);
  const menuExp = menuOn ? 'true' : 'false';
  const menuLine = menuOn ? '#1F80FF' : 'transparent';
  const menuRot = menuOn ? 'rotate(180deg)' : 'none';
  const menuOpen = () => setMenuOn(true);
  const menuClose = () => setMenuOn(false);
  const menuToggle = () => setMenuOn((on) => !on);

  return (
    <>
      <header style={{ position: "sticky", top: "0", zIndex: "20", background: "rgba(255,255,255,.97)", borderBottom: "1px solid #E6EBF2" }} onMouseLeave={menuClose}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px", gap: "24px" }}>
          <SmartLink href="/" style={{ display: "flex", alignItems: "center" }}>
            <img src="/assets/0a26a9fc5466e500fe56d6d8573e85de.png" alt="tickiot home" style={{ height: "42px", width: "auto", display: "block" }} />
          </SmartLink>
          {' '}
          <nav className="nav hide-m" style={{ display: "flex", gap: "30px", alignItems: "center" }}>
            <a href="#" onMouseEnter={menuOpen} onFocus={menuOpen} onClick={menuToggle} aria-expanded={menuExp} style={{ display: "flex", alignItems: "center", gap: "5px", height: "72px", boxSizing: "border-box", borderBottom: `2px solid ${menuLine}` }}>
              Products
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: menuRot, transition: "transform .2s" }}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
            {' '}
            <a href="#" onMouseEnter={menuClose}>
              Services
            </a>
            <a href="#" onMouseEnter={menuClose}>
              Resources
            </a>
            <a href="#" onMouseEnter={menuClose}>
              Company
            </a>
          </nav>
          {' '}
          <a href="#contact" style={{ background: "#1F80FF", color: "#fff", padding: "12px 20px", borderRadius: "10px", fontWeight: "600", fontSize: "15px" }}>
            Talk to an Expert
          </a>
        </div>
        {' '}
        {menuOn && (
          <div style={{ position: "absolute", left: "0", right: "0", top: "100%", background: "#fff", borderTop: "1px solid #E6EBF2", boxShadow: "0 28px 48px rgba(11,27,51,.14)" }}>
            <div className="wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0,3fr) minmax(0,1fr)", gap: "40px", paddingTop: "32px", paddingBottom: "28px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "28px 36px" }}>
                {menuCats.map((mc, mcIndex) => (
                  <div key={mcIndex}>
                    <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF", marginBottom: "10px" }}>
                      {mc.t}
                    </div>
                    {' '}
                    {mc.items.map((mi, miIndex) => (
                      <SmartLink key={miIndex} href={mi.href} className="mlink" style={{ display: "flex", alignItems: "baseline", gap: "8px", padding: "7px 10px", margin: "0 -10px", borderRadius: "8px", color: "#0B1B33" }}>
                        <span style={{ fontWeight: "700", fontSize: "15px" }}>
                          {mi.n}
                        </span>
                        <span style={{ fontSize: "13px", color: "#51627A" }}>
                          {mi.d}
                        </span>
                      </SmartLink>
                    ))}
                  </div>
                ))}
              </div>
              {' '}
              <SmartLink href="/products/rc500" style={{ display: "flex", flexDirection: "column", background: "linear-gradient(160deg,#0D2A5C,#0B1B33)", borderRadius: "16px", padding: "22px", color: "#fff" }}>
                <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#8DB8FF" }}>
                  Featured
                </div>
                {' '}
                <div style={{ background: "#fff", borderRadius: "10px", padding: "14px 10px", margin: "14px 0" }}>
                  <img src="/assets/b6f961a71d893d002188d61574a5cabe.webp" alt="RC500 5G router, rear ports" style={{ width: "100%", height: "auto", display: "block" }} />
                </div>
                {' '}
                <div style={{ fontSize: "18px", fontWeight: "700" }}>
                  RC500 5G Router
                </div>
                {' '}
                <div style={{ fontSize: "13px", lineHeight: "1.5", color: "#B9CCE8", margin: "6px 0 14px" }}>
                  Qualcomm X62 5G, Wi‑Fi 6 and dual SIM, designed and assembled in the USA.
                </div>
                {' '}
                <span style={{ marginTop: "auto", fontSize: "14px", fontWeight: "600", color: "#8DB8FF" }}>
                  View Product →
                </span>
              </SmartLink>
            </div>
            {' '}
            <div style={{ borderTop: "1px solid #E6EBF2", background: "#F7FAFF" }}>
              <div className="wrap" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", paddingTop: "14px", paddingBottom: "14px", fontSize: "14px" }}>
                <span style={{ color: "#51627A" }}>
                  Need Something Purpose-Built?
                  {' '}
                  <a href="#" style={{ fontWeight: "600" }}>
                    Custom &amp; OEM Hardware Services →
                  </a>
                </span>
                {' '}
                <a href="#" style={{ fontWeight: "600" }}>
                  View All Products →
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
