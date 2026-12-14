import Header from '../../components/Header.jsx';
import Footer from '../../components/Footer.jsx';
import SpecTabs from '../../components/SpecTabs.jsx';
import usePageTitle from '../../hooks/usePageTitle.js';
import SmartLink from '../../components/SmartLink.jsx';
import { chips, stats, pillars, uses, ucaas, box, related, specs } from '../../data/products/TK100.js';

export default function TK100() {
  usePageTitle("TK100 Cellular Cordless");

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
                Cellular Desk Phones
              </a>
              <span aria-hidden="true">
                /
              </span>
              <span style={{ color: "#0B1B33", fontWeight: "600" }}>
                TK100
              </span>
            </nav>
          </div>
          {' '}
          <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: "56px", alignItems: "center", paddingTop: "40px", paddingBottom: "64px" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                Cellular Desk Phones
              </div>
              {' '}
              <h1 style={{ fontSize: "56px", lineHeight: "1.05", letterSpacing: "-0.035em", fontWeight: "800", margin: "12px 0 14px" }}>
                TK100 Cellular Cordless
              </h1>
              {' '}
              <p style={{ fontSize: "22px", lineHeight: "1.35", fontWeight: "600", color: "#0B1B33", margin: "0 0 16px" }}>
                Enterprise voice, untethered.
              </p>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0 0 24px" }}>
                An enterprise-grade cellular cordless VoIP phone for organizations that need dependable voice without broadband or Wi-Fi. It pairs 4G LTE with advanced SIP telephony for secure, high-quality calls in healthcare, retail, public safety, construction, warehouses, remote offices and temporary workspaces.
              </p>
              {' '}
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "14px 22px", background: "#fff", border: "1px solid #E1E7F0", borderRadius: "14px", padding: "14px 20px", marginBottom: "30px" }}>
                <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#51627A" }}>
                  Certified
                </span>
                {' '}
                <img src="/assets/ab5ba7a606a702864f1331c06d21789d.png" alt="FCC" style={{ height: "30px", width: "auto", display: "block" }} />
                {' '}
                <img src="/assets/d9ec7af066a5bb89f053a4424a14bea1.png" alt="T-Mobile Network Certified" style={{ height: "30px", width: "auto", display: "block" }} />
                {' '}
                <span style={{ fontSize: "13px", color: "#51627A", borderLeft: "1px solid #E1E7F0", paddingLeft: "18px" }}>
                  RoHS and CE
                </span>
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
              <img src="/assets/3c78386df520839efaf644ab8984872c.png" alt="TK100 cellular cordless phone in its charging dock" style={{ width: "52%", height: "auto", display: "block", margin: "0 auto" }} />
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
            <a href="#ucaas" style={{ color: "#0B1B33", padding: "16px 0", whiteSpace: "nowrap" }}>
              UCaaS Features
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
                  Why a cellular phone system
                </h2>
              </div>
              {' '}
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0" }}>
                TK100 works with tickiot’s carrier-grade hosted voice platform with built-in redundancy. Every user gets the full enterprise feature set over 4G LTE, with no on-site PBX, servers or wiring.
              </p>
            </div>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "20px" }}>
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
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
              Key Features
            </div>
            {' '}
            <h2 style={{ fontSize: "40px", lineHeight: "1.1", letterSpacing: "-0.03em", margin: "10px 0 32px", fontWeight: "800" }}>
              Business voice that goes wherever the signal does
            </h2>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "16px" }}>
              {uses.map((u, uIndex) => (
                <div key={uIndex} style={{ border: "1px solid #E1E7F0", borderRadius: "16px", padding: "22px", background: "#fff" }}>
                  <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#E5EEFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <img src={u.icon} alt="" style={{ width: "26px", height: "26px" }} />
                  </div>
                  {' '}
                  <div style={{ fontSize: "17px", fontWeight: "700", margin: "16px 0 6px" }}>
                    {u.t}
                  </div>
                  {' '}
                  <div style={{ fontSize: "14px", lineHeight: "1.55", color: "#3A4A62" }}>
                    {u.d}
                  </div>
                </div>
              ))}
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
              All specifications are subject to change without notice.
            </p>
          </div>
        </section>
        {' '}
        <section id="ucaas" style={{ padding: "48px 0 88px" }}>
          <div className="wrap">
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
              Enterprise UCaaS Features
            </div>
            {' '}
            <h2 style={{ fontSize: "40px", letterSpacing: "-0.03em", margin: "10px 0 12px", fontWeight: "800" }}>
              An enterprise phone system, delivered over cellular
            </h2>
            {' '}
            <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#3A4A62", margin: "0 0 32px", maxWidth: "760px" }}>
              Pair it with tickiot UCaaS cloud calling. Feature availability depends on the seat package.
            </p>
            {' '}
            <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "20px" }}>
              {ucaas.map((g, gIndex) => (
                <div key={gIndex} style={{ border: "1px solid #E1E7F0", borderRadius: "16px", padding: "24px", background: "#F7FAFF" }}>
                  <div style={{ fontSize: "18px", fontWeight: "700", marginBottom: "14px" }}>
                    {g.t}
                  </div>
                  {' '}
                  {g.pts.map((pt, ptIndex) => (
                    <div key={ptIndex} style={{ display: "flex", gap: "10px", fontSize: "14px", lineHeight: "1.5", color: "#3A4A62", marginBottom: "9px" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1F80FF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "3px" }}>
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
                    TK100 Datasheet
                  </span>
                  <span style={{ fontSize: "13px", color: "#51627A" }}>
                    PDF · 0.7 MB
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
                Deploy Anywhere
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
              Talk to an expert about TK100
            </h2>
            {' '}
            <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#C9D7EC", margin: "0 0 28px" }}>
              Get pricing, UCaaS seat packages and help planning your rollout.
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
