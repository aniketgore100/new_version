import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import CaseStudies from '../components/CaseStudies.jsx';
import IndustryAccordion from '../components/IndustryAccordion.jsx';
import { CountUp, mailto } from '../components/Marketing.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import SmartLink from '../components/SmartLink.jsx';
import { logos, partners, products, stack, stats, stages, why } from '../data/home.js';

const problems = [
  { pain: 'Copper lines retiring', title: 'Keep alarm and elevator lines working', text: 'Move analog lines to cellular, without trenching new cable.', product: 'RCVx3', href: '/products/rcvx3', img: '/assets/5825728b853fe6962040869f8322b1a7.webp' },
  { pain: 'Dropped connections', title: 'Turn every vehicle into a mobile office', text: 'Rugged 5G with dual SIM failover for patrol cars and fleets.', product: 'RC500', href: '/products/rc500', img: '/assets/b6f961a71d893d002188d61574a5cabe.webp' },
  { pain: 'No power or network', title: 'Get sites online off the grid', text: 'Solar power and cellular connectivity where wired lines do not reach.', product: 'ST120', href: '/products/st120', img: '/assets/ff9557587d3953e43231530c29b1585d.webp' },
  { pain: 'Help is too far away', title: 'Put emergency calling where people are', text: 'One push for help on campuses, parks and public spaces.', product: 'ECB100', href: '/products/ecb100', img: '/assets/26d24e51e68acb039bae3eb00efc7fea.webp' },
];

export default function Home() {
  usePageTitle('tickiot | 5G routers, cellular phones and emergency call boxes');

  return (
    <>
      <div style={{ background: "#fff" }}>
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
        {' '}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <div className="eyebrow" style={{ color: "#6FE3FF" }}>5G networking · Public safety · Enterprise voice</div>
              <h1>Stay connected <span className="grad">when it matters most.</span></h1>
              <p className="lead">
                Rugged 5G routers, cellular phones, emergency call boxes and solar power, designed, installed and supported by one accountable team.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href={mailto('Quote request')}>Get a Quote →</a>
                <a className="btn btn-ghost" href="#products">Explore Products</a>
              </div>
              <div className="proof">
                <span>Certified: T-Mobile, AT&amp;T, Verizon</span>
                <span>240+ customers</span>
                <span>U.S.-based since 2020</span>
              </div>
            </div>
            <HeroCarousel />
          </div>
        </section>
        <section style={{ borderTop: "1px solid #E6EBF2", borderBottom: "1px solid #E6EBF2", padding: "44px 0" }}>
          <div className="wrap">
            <div style={{ textAlign: "center", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.01em", color: "#0B1B33", marginBottom: "28px" }}>
              Trusted by 240+ public sector and enterprise customers
            </div>
            {' '}
            <div className="marquee" style={{ overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)" }}>
              <div className="ltrack" style={{ display: "flex", alignItems: "center", width: "max-content" }}>
                {[...logos, ...logos].map((l, lIndex) => (
                  <div key={lIndex} style={{ height: "104px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 36px", flexShrink: "0" }} title={l.name}>
                    <img src={l.img} alt={l.name} style={{ maxHeight: l.h, maxWidth: "240px", objectFit: "contain" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <div className="stats">
          <div className="wrap grid-4">
            {stats.map((s) => (
              <div key={s.l}>
                <div className="stat-v"><CountUp value={s.v} /></div>
                <div className="stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <section className="section tint">
          <div className="wrap">
            <div className="center">
              <div className="eyebrow">Sound familiar?</div>
              <h2 className="title">Start with the problem you need solved</h2>
            </div>
            <div className="grid-4">
              {problems.map((p) => (
                <SmartLink key={p.href} href={p.href} className="tile">
                  <div className="tile-img"><img src={p.img} alt={p.product} /></div>
                  <div className="pain">{p.pain}</div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <span className="more">See the {p.product} →</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
        <section id="products" className="section">
          <div className="wrap">
            <div className="center">
              <div className="eyebrow">Products</div>
              <h2 className="title">Everything your deployment needs</h2>
              <p className="sub">Pick a device, or let us put the whole system together for you.</p>
            </div>
            <div className="grid-4">
              {products.map((p) => (
                <SmartLink key={p.name} href={p.href === '#' ? mailto(p.name) : p.href} className="tile">
                  <div className="tile-img"><img src={p.img} alt={p.alt} /></div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <span className="more">{p.href === '#' ? 'Ask us about it' : 'Explore'} →</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
        <section style={{ padding: "96px 0" }}>
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap", marginBottom: "40px" }}>
              <div>
                <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: ".08em", textTransform: "uppercase", color: "#1F80FF" }}>
                  Customer Results
                </div>
                {' '}
                <h2 style={{ fontSize: "42px", letterSpacing: "-0.03em", margin: "10px 0 0", fontWeight: "800" }}>
                  Cities and agencies already rely on it
                </h2>
              </div>
              {' '}
              <a href="#" style={{ fontWeight: "600" }}>
                All Case Studies →
              </a>
            </div>
            {' '}
            <CaseStudies />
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
              <a href={mailto('PhoneMDM demo')} style={{ background: "#1F80FF", color: "#fff", padding: "14px 24px", borderRadius: "10px", fontWeight: "600" }}>
                Book a PhoneMDM Demo
              </a>
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="wrap">
            <div className="center">
              <div className="eyebrow">How it works</div>
              <h2 className="title">From first call to long-term support</h2>
            </div>
            <div className="grid-3">
              {stages.map((s) => (
                <div key={s.n} className="tile">
                  <span className="more" style={{ margin: "4px" }}>Step {s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
            <div className="grid-3" style={{ marginTop: "40px" }}>
              {why.map((w) => (
                <div key={w.t} style={{ borderLeft: "3px solid #1F80FF", paddingLeft: "18px" }}>
                  <div style={{ fontWeight: "700", marginBottom: "6px" }}>{w.t}</div>
                  <div className="sub" style={{ fontSize: "14px", margin: "0" }}>{w.d}</div>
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
        <section id="contact" className="section dark">
          <div className="wrap">
            <div className="center" style={{ marginBottom: "0" }}>
              <div className="eyebrow">Ready when you are</div>
              <h2 className="title">Tell us about your site. We will help you scope it.</h2>
              <p className="sub">From a single device to a fully managed rollout, talk directly with our engineers.</p>
              <div className="actions" style={{ justifyContent: "center", marginTop: "32px" }}>
                <a className="btn btn-primary" href={mailto('Quote request')}>Request a Quote →</a>
                <a className="btn btn-light" href={mailto('Talk to an expert')}>Talk to an Expert</a>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
