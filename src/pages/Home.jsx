import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { PillLink, HeroStage, StoryCarousel } from '../components/Showcase.jsx';
import IndustryAccordion from '../components/IndustryAccordion.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import Ticker from '../components/Ticker.jsx';
import SmartLink from '../components/SmartLink.jsx';
import { quick, logos, partners, products, stack, stats, stages, why } from '../data/home.js';

export default function Home() {
  usePageTitle("Tickiot homepage");

  return (
    <>
      <div style={{ background: "#fff" }}>
        <Ticker />
        {' '}
        <div style={{ borderBottom: "1px solid #E6EBF2", fontSize: "13px" }}>
          <div className="wrap hide-m" style={{ display: "flex", justifyContent: "flex-end", gap: "24px", paddingTop: "8px", paddingBottom: "8px" }}>
            <a href="#" style={{ color: "#51627A" }}>
              PhoneMDM Login
            </a>
            <a href="#" style={{ color: "#51627A" }}>
              Partner Portal
            </a>
            <a href="#" style={{ color: "#51627A" }}>
              How to Buy
            </a>
            <a href="#" style={{ color: "#51627A" }}>
              Support
            </a>
            <a href="#" style={{ color: "#51627A" }}>
              Contact
            </a>
          </div>
        </div>
        {' '}
        <Header />
        <section className="hero">
          <div className="wrap hero-head">
            <div className="eyebrow">5G networking · Public safety · Enterprise voice</div>
            <h1>Connected hardware,{' '}<br className="hide-m" />built for real-world deployment.</h1>
            <p className="hero-lead">
              tickiot designs, manufactures and supports mission-critical connectivity and communication systems, managed from one cloud platform.
            </p>
            <div className="actions">
              <PillLink href="#products">Explore Products</PillLink>
              <a className="pill pill-outline" href="#contact">Talk to an Expert</a>
            </div>
          </div>
          <HeroStage />
          <div className="wrap" style={{ padding: "24px 32px 48px" }}>
            <div className="marquee" style={{ overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)" }}>
              <div className="track" style={{ display: "flex", gap: "14px", width: "max-content", padding: "6px 0" }}>
                {[...quick, ...quick].map((q, qIndex) => (
                  <a key={qIndex} href="#products" className="card" style={{ display: "flex", alignItems: "center", gap: "10px", background: "#fff", border: "1px solid #E1E7F0", borderRadius: "999px", padding: "14px 22px", color: "#0B1B33", fontWeight: "600", whiteSpace: "nowrap" }}>
                    {q.name}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="logo-band">
          <div className="band-title">Trusted by 240+ public sector and enterprise customers</div>
          <div className="wrap logo-grid">
            {logos.map((l) => <div key={l.name} title={l.name}><img src={l.img} alt={l.name} /></div>)}
          </div>
        </section>
        <section id="products" className="section">
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", marginBottom: "40px" }}>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                  Products
                </div>
                {' '}
                <h2 style={{ fontSize: "42px", letterSpacing: "-0.03em", margin: "10px 0 0", fontWeight: "800" }}>
                  Everything Your Deployment Needs
                </h2>
              </div>
              {' '}
              <a href="#" style={{ fontWeight: "600" }}>
                View All Products and Compare →
              </a>
            </div>
            {' '}
            <div className="grid-4">
              {products.map((p) => (
                <SmartLink key={p.name} href={p.href} className="tile">
                  <div className="tile-img"><img src={p.img} alt={p.alt} /></div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <span className="more">Explore →</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
        <section style={{ background: "radial-gradient(ellipse 70% 45% at 50% 42%,rgba(31,128,255,.22),transparent 70%),linear-gradient(180deg,#0B1B33 0%,#0D2A5C 55%,#0F3A7A 100%)", color: "#fff", padding: "96px 0" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "680px" }}>
                <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#8DB8FF" }}>
                  Complete Solution
                </div>
                {' '}
                <h2 style={{ fontSize: "42px", letterSpacing: "-0.03em", margin: "10px 0 0", fontWeight: "800" }}>
                  One partner, from design to long-term support
                </h2>
              </div>
              {' '}
              <p style={{ fontSize: "18px", lineHeight: "1.6", color: "#B6C4DA", margin: "0", maxWidth: "440px" }}>
                Hardware, connectivity, deployment and management from a single accountable team, so nothing falls between vendors.
              </p>
            </div>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px", marginTop: "48px" }}>
              {stack.map((p, pIndex) => (
                <div key={pIndex} style={{ background: "rgba(18,39,74,.72)", border: "1px solid #2A4C82", borderRadius: "18px", padding: "28px", display: "flex", flexDirection: "column", boxShadow: "0 12px 30px rgba(4,12,28,.25)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 18px rgba(31,128,255,.35)" }}>
                      <img src={p.icon} alt="" style={{ width: "28px", height: "28px" }} />
                    </div>
                    {' '}
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "#5F7FAE" }}>
                      {p.n}
                    </div>
                  </div>
                  {' '}
                  <div style={{ fontSize: "22px", fontWeight: "700", margin: "20px 0 4px" }}>
                    {p.t}
                  </div>
                  {' '}
                  <div style={{ fontSize: "15px", fontWeight: "600", color: "#8DB8FF", marginBottom: "10px" }}>
                    {p.h}
                  </div>
                  {' '}
                  <div style={{ fontSize: "15px", lineHeight: "1.6", color: "#B6C4DA" }}>
                    {p.d}
                  </div>
                </div>
              ))}
            </div>
            {' '}
            <div style={{ marginTop: "56px", background: "#12274A", border: "1px solid #23406E", borderRadius: "20px", padding: "14px", boxShadow: "0 30px 60px rgba(0,0,0,.35)" }}>
              <div style={{ display: "flex", gap: "7px", padding: "4px 6px 12px" }}>
                <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#3A5683" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#3A5683" }} />
                <span style={{ width: "11px", height: "11px", borderRadius: "50%", background: "#3A5683" }} />
              </div>
              {' '}
              <img src="/assets/139ddafb5b2f51adf8e62d1e89b5ad51.webp" alt="PhoneMDM operations dashboard showing fleet status, telemetry and device alerts" style={{ display: "block", width: "100%", height: "auto", borderRadius: "10px" }} />
            </div>
            {' '}
            <div style={{ display: "flex", justifyContent: "center", marginTop: "28px" }}>
              <a href="#" style={{ background: "#1F80FF", color: "#fff", padding: "14px 24px", borderRadius: "10px", fontWeight: "600" }}>
                Explore PhoneMDM
              </a>
            </div>
          </div>
        </section>
        <section style={{ padding: "96px 0", background: "#F5F8FC" }}>
          <div className="wrap">
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
              Solutions
            </div>
            {' '}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", margin: "10px 0 36px" }}>
              <h2 style={{ fontSize: "42px", letterSpacing: "-0.03em", margin: "0", fontWeight: "800", maxWidth: "640px" }}>
                Built for the places your operations run
              </h2>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#51627A", margin: "0", maxWidth: "460px" }}>
                Purpose-built hardware and services for first responders, transit, schools, cities and critical facilities. Hover a market to explore.
              </p>
            </div>
            {' '}
            <IndustryAccordion />
          </div>
        </section>
        <section className="section stories">
          <div className="wrap split-head">
            <div>
              <div className="eyebrow">Customer Results</div>
              <h2 className="title">Proven in Mission-Critical Deployments</h2>
            </div>
            <a href="#" style={{ fontWeight: "600" }}>All Case Studies →</a>
          </div>
          <StoryCarousel />
        </section>
        <section style={{ background: "linear-gradient(180deg,#E3EEFF 0%,#F2F7FF 55%,#F7FAFF 100%)", padding: "88px 0" }}>
          <div className="wrap">
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "20px", textAlign: "center", marginBottom: "72px" }}>
              {stats.map((s, sIndex) => (
                <div key={sIndex} style={{ background: "#fff", borderRadius: "16px", borderTop: "4px solid #1F80FF", padding: "28px 20px", boxShadow: "0 10px 30px rgba(15,58,122,.10)" }}>
                  <div style={{ fontSize: "46px", fontWeight: "800", letterSpacing: "-0.03em", color: "#1F80FF" }}>
                    {s.v}
                  </div>
                  <div style={{ fontSize: "15px", lineHeight: "1.45", color: "#2B3A52", fontWeight: "500", marginTop: "8px" }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
            {' '}
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
              Why tickiot
            </div>
            {' '}
            <h2 style={{ fontSize: "42px", letterSpacing: "-0.03em", margin: "10px 0 40px", fontWeight: "800" }}>
              One partner, from design to long-term support
            </h2>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: "12px" }}>
              {stages.map((s, sIndex) => (
                <div key={sIndex} style={{ background: "#fff", border: "1px solid #CFE0FA", borderTop: "4px solid #1F80FF", borderRadius: "14px", padding: "20px", boxShadow: "0 8px 24px rgba(15,58,122,.08)" }}>
                  <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#1F80FF", color: "#fff", fontWeight: "700", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(31,128,255,.35)" }}>
                    {s.n}
                  </div>
                  {' '}
                  <div style={{ fontSize: "17px", fontWeight: "700", margin: "14px 0 6px" }}>
                    {s.t}
                  </div>
                  {' '}
                  <div style={{ fontSize: "13px", lineHeight: "1.5", color: "#3A4A62" }}>
                    {s.d}
                  </div>
                </div>
              ))}
            </div>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px", marginTop: "20px" }}>
              {why.map((w, wIndex) => (
                <div key={wIndex} style={{ padding: "6px 0 6px 18px", borderLeft: "3px solid #1F80FF" }}>
                  <div style={{ fontSize: "17px", fontWeight: "700", marginBottom: "6px", color: "#0B1B33" }}>
                    {w.t}
                  </div>
                  {' '}
                  <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#3A4A62" }}>
                    {w.d}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section style={{ padding: "64px 0", borderBottom: "1px solid #E6EBF2" }}>
          <div className="wrap">
            <div style={{ textAlign: "center", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.01em", color: "#0B1B33", marginBottom: "28px" }}>
              Technology and Carrier Partners
            </div>
            {' '}
            <div className="marquee" style={{ overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)" }}>
              <div className="ptrack" style={{ display: "flex", alignItems: "center", width: "max-content" }}>
                {[...partners, ...partners].map((l, lIndex) => (
                  <div key={lIndex} style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 40px", flexShrink: "0" }} title={l.name}>
                    <img src={l.img} alt={l.name} style={{ maxHeight: l.h, maxWidth: "200px", objectFit: "contain" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="contact" style={{ padding: "88px 0" }}>
          <div className="wrap">
            <div className="stack-m" style={{ background: "#1F80FF", color: "#fff", borderRadius: "24px", padding: "56px", display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)", gap: "32px", alignItems: "center" }}>
              <div>
                <h2 style={{ fontSize: "38px", letterSpacing: "-0.03em", margin: "0 0 12px", fontWeight: "800" }}>
                  Planning a Deployment?
                </h2>
                {' '}
                <p style={{ fontSize: "18px", lineHeight: "1.55", color: "#DCE8FF", margin: "0" }}>
                  From a single device to a custom platform or a fully managed rollout, our engineers can help you scope it.
                </p>
              </div>
              {' '}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "flex-end" }}>
                <a href="#" style={{ background: "#fff", color: "#0B1B33", padding: "15px 24px", borderRadius: "10px", fontWeight: "600" }}>
                  Talk to an Expert
                </a>
                {' '}
                <a href="#" style={{ border: "1px solid #9CC1FF", color: "#fff", padding: "15px 24px", borderRadius: "10px", fontWeight: "600" }}>
                  Request a Quote
                </a>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
