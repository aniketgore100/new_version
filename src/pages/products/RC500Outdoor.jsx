import Header from '../../components/Header.jsx';
import Footer from '../../components/Footer.jsx';
import SpecTabs from '../../components/SpecTabs.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
import SmartLink from '../../components/SmartLink.jsx';
import { chips, stats, pillars, uses, deployPts, accessories, box, related, specs } from '../../data/products/RC500Outdoor.js';

export default function RC500Outdoor() {
  usePageTitle("RC500 Outdoor 5G Router");

  return (
    <>
      <div style={{ background: "#fff" }}>
        <Header />
        {' '}
        <section style={{ background: "#fff", borderBottom: "1px solid #E6EBF2" }}>
          <div className="wrap" style={{ paddingTop: "20px" }}>
            <nav aria-label="Breadcrumb" style={{ fontSize: "13px", color: "#51627A", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <SmartLink href="/" style={{ color: "#51627A" }}>
                Home
              </SmartLink>
              <span aria-hidden="true">
                /
              </span>
              <a href="#" style={{ color: "#51627A" }}>
                Products
              </a>
              <span aria-hidden="true">
                /
              </span>
              <a href="#" style={{ color: "#51627A" }}>
                5G Routers &amp; Modems
              </a>
              <span aria-hidden="true">
                /
              </span>
              <span style={{ color: "#0B1B33", fontWeight: "600" }}>
                RC500 Outdoor
              </span>
            </nav>
          </div>
          {' '}
          <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: "56px", alignItems: "center", paddingTop: "40px", paddingBottom: "64px" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                5G Routers &amp; Modems
              </div>
              {' '}
              <h1 style={{ fontSize: "56px", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "800", margin: "12px 0 14px" }}>
                RC500 Outdoor 5G Router
              </h1>
              {' '}
              <p style={{ fontSize: "22px", lineHeight: "1.35", fontWeight: "600", color: "#0B1B33", margin: "0 0 16px" }}>
                Rugged IP66 5G, built for the field.
              </p>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0 0 24px" }}>
                The high-performance RC500 5G router in a rugged IP66-rated outdoor enclosure. It protects your cellular networking equipment from dust, rain, water and harsh conditions for fixed and mobile outdoor deployments. Powered by the Qualcomm® Snapdragon™ X62 5G Modem-RF System.
              </p>
              {' '}
              <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#fff", border: "1px solid #CFE0FA", borderRadius: "999px", padding: "8px 16px 8px 10px", fontSize: "14px", fontWeight: "700", marginBottom: "18px" }}>
                <img src="/assets/368b9ebde16295d2011b4010779e4cb1.png" alt="United States flag" style={{ height: "18px", width: "auto", display: "block", borderRadius: "2px", boxShadow: "0 0 0 1px rgba(11,27,51,.12)" }} />
                Designed &amp; Assembled in the USA
              </div>
              {' '}
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "14px 22px", background: "#fff", border: "1px solid #E1E7F0", borderRadius: "14px", padding: "14px 20px", marginBottom: "30px" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#51627A" }}>
                  Certified
                </span>
                {' '}
                <img src="/assets/ab5ba7a606a702864f1331c06d21789d.png" alt="FCC" style={{ height: "30px", width: "auto", display: "block" }} />
                {' '}
                <img src="/assets/70ba1869649dbe773ca55746530eaceb.png" alt="PTCRB" style={{ height: "28px", width: "auto", display: "block" }} />
                {' '}
                <img src="/assets/d9ec7af066a5bb89f053a4424a14bea1.png" alt="T-Mobile Network Certified" style={{ height: "40px", width: "auto", display: "block" }} />
                {' '}
                <img src="/assets/a9776a0b452dcfc35ff7373053dde5a5.png" alt="T-Mobile T-Priority" style={{ height: "26px", width: "auto", display: "block" }} />
                {' '}
                <img src="/assets/7a03d48ed185757e08c27802589824b4.png" alt="AT&T" style={{ height: "30px", width: "auto", display: "block" }} />
              </div>
              {' '}
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a href="#contact" style={{ background: "#1F80FF", color: "#fff", padding: "14px 24px", borderRadius: "10px", fontWeight: "600" }}>
                  Request a Quote
                </a>
                {' '}
                <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", background: "#fff", border: "1px solid #CBD5E3", color: "#0B1B33", padding: "13px 22px", borderRadius: "10px", fontWeight: "600" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                  </svg>
                  Download Datasheet
                </a>
              </div>
            </div>
            {' '}
            <div style={{ background: "#fff", padding: "8px 0 0" }}>
              <img src="/assets/437de8c815f593869f5452a93633d687.png" alt="RC500 Outdoor 5G router in an IP66 enclosure with external cellular and Wi-Fi antennas" style={{ height: "440px", width: "auto", maxWidth: "100%", display: "block", margin: "0 auto" }} />
              {' '}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: "8px", marginTop: "28px" }}>
                {chips.map((ch, chIndex) => (
                  <div key={chIndex} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textAlign: "center", padding: "12px 4px", borderRadius: "12px", background: "#F2F7FF" }}>
                    <img src={ch.icon} alt="" style={{ width: "26px", height: "26px" }} />
                    {' '}
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#0B1B33" }}>
                      {ch.t}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {' '}
        <section style={{ background: "#0B1B33", color: "#fff" }}>
          <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "24px", paddingTop: "40px", paddingBottom: "40px" }}>
            {stats.map((s, sIndex) => (
              <div key={sIndex} style={{ borderLeft: "2px solid #1F80FF", paddingLeft: "18px" }}>
                <div style={{ fontSize: "34px", fontWeight: "800", letterSpacing: "-0.02em" }}>
                  {s.v}
                </div>
                <div style={{ fontSize: "14px", color: "#B9CCE8", marginTop: "4px" }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </section>
        {' '}
        <div style={{ position: "sticky", top: "72px", zIndex: "10", background: "rgba(255,255,255,.97)", borderBottom: "1px solid #E6EBF2" }}>
          <nav aria-label="On this page" className="wrap" style={{ display: "flex", gap: "28px", overflowX: "auto", fontSize: "15px", fontWeight: "600" }}>
            <a href="#overview" style={{ color: "#0B1B33", padding: "16px 0", whiteSpace: "nowrap" }}>
              Overview
            </a>
            {' '}
            <a href="#specs" style={{ color: "#0B1B33", padding: "16px 0", whiteSpace: "nowrap" }}>
              Specifications
            </a>
            {' '}
            <a href="#deploy" style={{ color: "#0B1B33", padding: "16px 0", whiteSpace: "nowrap" }}>
              Deployment Options
            </a>
            {' '}
            <a href="#accessories" style={{ color: "#0B1B33", padding: "16px 0", whiteSpace: "nowrap" }}>
              Accessories
            </a>
            {' '}
            <a href="#downloads" style={{ color: "#0B1B33", padding: "16px 0", whiteSpace: "nowrap" }}>
              Downloads
            </a>
          </nav>
        </div>
        {' '}
        <section id="overview" style={{ padding: "88px 0 40px" }}>
          <div className="wrap">
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.3fr)", gap: "56px", alignItems: "end", marginBottom: "40px" }}>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                  Overview
                </div>
                {' '}
                <h2 style={{ fontSize: "40px", lineHeight: "1.1", letterSpacing: "-0.03em", margin: "10px 0 0", fontWeight: "800" }}>
                  Secure, practical and valuable by design
                </h2>
              </div>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0" }}>
                Ultra-fast data, low latency and network efficiency for real-time communication and data-intensive operations, with failover built in so critical sites stay online.
              </p>
            </div>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px" }}>
              {pillars.map((p, pIndex) => (
                <div key={pIndex} style={{ border: "1px solid #E1E7F0", borderTop: "4px solid #1F80FF", borderRadius: "16px", padding: "28px", background: "#fff" }}>
                  <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                    {p.k}
                  </div>
                  {' '}
                  <div style={{ fontSize: "22px", fontWeight: "700", margin: "8px 0 16px" }}>
                    {p.t}
                  </div>
                  {' '}
                  {p.pts.map((pt, ptIndex) => (
                    <div key={ptIndex} style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#3A4A62", marginBottom: "10px" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                        <path d="M5 12l5 5 9-10" />
                      </svg>
                      {pt}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        {' '}
        <section style={{ padding: "48px 0 88px" }}>
          <div className="wrap">
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.3fr)", gap: "56px", alignItems: "end", marginBottom: "32px" }}>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                  Built For
                </div>
                {' '}
                <h2 style={{ fontSize: "40px", lineHeight: "1.1", letterSpacing: "-0.03em", margin: "10px 0 0", fontWeight: "800" }}>
                  Proven where connectivity is hardest
                </h2>
              </div>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0" }}>
                Outdoor RC500 deployments power solar camera poles, parking meters and park emergency phones for cities across California.
              </p>
            </div>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px" }}>
              {uses.map((u, uIndex) => (
                <SmartLink key={uIndex} href="/" className="card" style={{ display: "flex", flexDirection: "column", border: "1px solid #E1E7F0", borderRadius: "16px", overflow: "hidden", background: "#fff", color: "#0B1B33" }}>
                  <div style={{ height: "200px", background: `url(${u.img}) ${u.pos}/cover no-repeat` }} />
                  {' '}
                  <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: "1" }}>
                    <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#1F80FF" }}>
                      {u.t}
                    </div>
                    {' '}
                    <div style={{ fontSize: "17px", fontWeight: "700", lineHeight: "1.35", margin: "8px 0 8px" }}>
                      {u.h}
                    </div>
                    {' '}
                    <div style={{ fontSize: "14px", lineHeight: "1.55", color: "#3A4A62", marginBottom: "16px" }}>
                      {u.d}
                    </div>
                    {' '}
                    <span style={{ marginTop: "auto", fontSize: "14px", fontWeight: "600", color: "#1F80FF" }}>
                      {u.c} →
                    </span>
                  </div>
                </SmartLink>
              ))}
            </div>
            {' '}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", marginTop: "24px", fontSize: "14px", color: "#51627A" }}>
              <span style={{ fontWeight: "600", color: "#0B1B33", marginRight: "4px" }}>
                Also Used In
              </span>
              <span style={{ border: "1px solid #CFE0FA", borderRadius: "999px", padding: "6px 12px", background: "#F7FAFF" }}>
                Transportation &amp; Fleet
              </span>
              <span style={{ border: "1px solid #CFE0FA", borderRadius: "999px", padding: "6px 12px", background: "#F7FAFF" }}>
                Education &amp; Campuses
              </span>
              <span style={{ border: "1px solid #CFE0FA", borderRadius: "999px", padding: "6px 12px", background: "#F7FAFF" }}>
                Utilities
              </span>
              <span style={{ border: "1px solid #CFE0FA", borderRadius: "999px", padding: "6px 12px", background: "#F7FAFF" }}>
                Enterprise Failover
              </span>
            </div>
          </div>
        </section>
        {' '}
        <section id="specs" style={{ background: "#F7FAFF", borderTop: "1px solid #E6EBF2", borderBottom: "1px solid #E6EBF2", padding: "88px 0" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", marginBottom: "28px" }}>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                  Specifications
                </div>
                {' '}
                <h2 style={{ fontSize: "40px", letterSpacing: "-0.03em", margin: "10px 0 0", fontWeight: "800" }}>
                  Technical Specifications
                </h2>
              </div>
              {' '}
              <a href="#" style={{ fontWeight: "600" }}>
                Full Datasheet (PDF) →
              </a>
            </div>
            {' '}
            <SpecTabs specs={specs} />
            {' '}
            {' '}
            <p style={{ fontSize: "13px", color: "#51627A", margin: "14px 0 0" }}>
              Verizon certification in progress. All specifications are subject to change without notice.
            </p>
          </div>
        </section>
        {' '}
        <section id="deploy" style={{ padding: "88px 0 40px" }}>
          <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,0.85fr) minmax(0,1.15fr)", gap: "56px", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                Deployment Options
              </div>
              {' '}
              <h2 style={{ fontSize: "40px", lineHeight: "1.1", letterSpacing: "-0.03em", margin: "10px 0 18px", fontWeight: "800" }}>
                Multiple deployment options, one reliable solution
              </h2>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0 0 22px" }}>
                Combine the enclosure with the equipment each site needs.
              </p>
              {' '}
              {deployPts.map((dp, dpIndex) => (
                <div key={dpIndex} style={{ display: "flex", gap: "10px", fontSize: "15px", lineHeight: "1.5", color: "#3A4A62", marginBottom: "10px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  {dp}
                </div>
              ))}
            </div>
            {' '}
            <div style={{ border: "1px solid #E1E7F0", borderRadius: "20px", padding: "16px", background: "#fff" }}>
              <img src="/assets/d53002ae812d810a3e4e43c3fcd9d749.png" alt="RC500 Outdoor with camera, directional antenna and solar power options" style={{ width: "100%", height: "auto", display: "block", borderRadius: "10px" }} />
            </div>
          </div>
        </section>
        {' '}
        <section id="accessories" style={{ padding: "48px 0 88px" }}>
          <div className="wrap">
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
              Accessories
            </div>
            {' '}
            <h2 style={{ fontSize: "40px", letterSpacing: "-0.03em", margin: "10px 0 32px", fontWeight: "800" }}>
              Complete the Deployment
            </h2>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "20px" }}>
              {accessories.map((x, xIndex) => (
                <div key={xIndex} className="card" style={{ display: "grid", gridTemplateColumns: "120px minmax(0,1fr)", gap: "18px", alignItems: "center", border: "1px solid #E1E7F0", borderRadius: "16px", padding: "16px", background: "#fff" }}>
                  <div style={{ height: "110px", borderRadius: "12px", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                    <img src={x.img} alt={x.t} style={{ maxWidth: "100%", maxHeight: "104px", objectFit: "contain" }} />
                  </div>
                  {' '}
                  <div>
                    <div style={{ fontSize: "17px", fontWeight: "700" }}>
                      {x.t}
                    </div>
                    <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#51627A", marginTop: "4px" }}>
                      {x.d}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {' '}
        <section id="downloads" style={{ padding: "0 0 88px" }}>
          <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px" }}>
            <div style={{ border: "1px solid #E1E7F0", borderRadius: "16px", padding: "28px" }}>
              <div style={{ fontSize: "20px", fontWeight: "700", marginBottom: "16px" }}>
                Downloads
              </div>
              {' '}
              <a href="#" className="card" style={{ display: "flex", alignItems: "center", gap: "14px", border: "1px solid #E1E7F0", borderRadius: "12px", padding: "14px 16px", color: "#0B1B33" }}>
                <span style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#E5EEFF", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                    <path d="M14 3v6h6M12 12v6M9 15l3 3 3-3" />
                  </svg>
                </span>
                {' '}
                <span style={{ flex: "1" }}>
                  <span style={{ display: "block", fontWeight: "700" }}>
                    RC500 Outdoor Datasheet
                  </span>
                  <span style={{ fontSize: "13px", color: "#51627A" }}>
                    PDF · 2.1 MB
                  </span>
                </span>
                {' '}
                <span style={{ fontWeight: "600", color: "#1F80FF" }}>
                  Download
                </span>
              </a>
            </div>
            {' '}
            <div style={{ border: "1px solid #E1E7F0", borderRadius: "16px", padding: "28px" }}>
              <div style={{ fontSize: "20px", fontWeight: "700", marginBottom: "16px" }}>
                In the Box
              </div>
              {' '}
              {box.map((bx, bxIndex) => (
                <div key={bxIndex} style={{ display: "flex", gap: "10px", fontSize: "15px", color: "#3A4A62", marginBottom: "10px" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "2px" }}>
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                  {bx}
                </div>
              ))}
            </div>
          </div>
        </section>
        {' '}
        <section style={{ padding: "0 0 96px" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "28px", gap: "16px", flexWrap: "wrap" }}>
              <h2 style={{ fontSize: "34px", letterSpacing: "-0.03em", margin: "0", fontWeight: "800" }}>
                Related Products
              </h2>
              {' '}
              <a href="#" style={{ fontWeight: "600" }}>
                All 5G Routers &amp; Modems →
              </a>
            </div>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "20px" }}>
              {related.map((rp, rpIndex) => (
                <SmartLink key={rpIndex} href={rp.href} className="card" style={{ display: "flex", flexDirection: "column", border: "1px solid #E1E7F0", borderRadius: "16px", padding: "16px", color: "#0B1B33" }}>
                  {rp.img && (
                    <div style={{ height: "150px", borderRadius: "12px", background: "#F5F8FC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <img src={rp.img} alt={rp.n} style={{ maxWidth: "85%", maxHeight: "130px", objectFit: "contain" }} />
                    </div>
                  )}
                  {' '}
                  {rp.noImg && (
                    <div className="ph" style={{ height: "150px" }}>
                      Photo: {rp.n}
                    </div>
                  )}
                  {' '}
                  <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", color: "#1F80FF", margin: "16px 4px 4px" }}>
                    {rp.c}
                  </div>
                  {' '}
                  <div style={{ fontSize: "17px", fontWeight: "700", margin: "0 4px 14px" }}>
                    {rp.n}
                  </div>
                  {' '}
                  <span style={{ margin: "auto 4px 0", fontSize: "14px", fontWeight: "600", color: "#1F80FF" }}>
                    View Product →
                  </span>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
        {' '}
        <section id="contact" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 0%,rgba(31,128,255,.25),transparent 70%),linear-gradient(180deg,#0B1B33,#0D2A5C)", color: "#fff", padding: "80px 0" }}>
          <div className="wrap" style={{ textAlign: "center", maxWidth: "760px" }}>
            <h2 style={{ fontSize: "40px", letterSpacing: "-0.03em", margin: "0 0 12px", fontWeight: "800" }}>
              Talk to an expert about RC500 Outdoor
            </h2>
            {' '}
            <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#C9D7EC", margin: "0 0 28px" }}>
              Get pricing, antenna and power recommendations, and help planning your rollout.
            </p>
            {' '}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="mailto:sales@tickiot.com" style={{ background: "#1F80FF", color: "#fff", padding: "14px 24px", borderRadius: "10px", fontWeight: "600" }}>
                Request a Quote
              </a>
              {' '}
              <a href="#" style={{ background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.3)", color: "#fff", padding: "13px 22px", borderRadius: "10px", fontWeight: "600" }}>
                Download Datasheet
              </a>
            </div>
          </div>
        </section>
        {' '}
        <Footer />
      </div>
    </>
  );
}
