import { footer } from '../data/navigation.js';

export default function Footer() {
  return (
    <>
      <footer style={{ background: "#EEF5FF", borderTop: "1px solid #D6E6FF", color: "#51627A", padding: "72px 0 32px", fontSize: "14px" }}>
        <div className="wrap">
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.6fr) repeat(3,minmax(0,1fr))", gap: "32px" }}>
            <div>
              <img src="/assets/0a26a9fc5466e500fe56d6d8573e85de.png" alt="tickiot" style={{ height: "30px", width: "auto", display: "block" }} />
              {' '}
              <p style={{ lineHeight: "1.6", margin: "14px 0 18px", maxWidth: "300px" }}>
                Connected hardware and cloud management for mission-critical operations.
              </p>
              {' '}
              <a href="mailto:sales@tickiot.com" style={{ color: "#1F80FF", fontWeight: "600" }}>
                sales@tickiot.com
              </a>
            </div>
            {' '}
            {footer.map((f, fIndex) => (
              <div key={fIndex}>
                <div style={{ color: "#0B1B33", fontWeight: "600", marginBottom: "14px" }}>
                  {f.h}
                </div>
                {' '}
                {f.links.map((k, kIndex) => (
                  <div key={kIndex} style={{ marginBottom: "10px" }}>
                    <a href="#" style={{ color: "#41526B" }}>
                      {k}
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {' '}
          <div style={{ borderTop: "1px solid #DDE4EE", marginTop: "48px", paddingTop: "24px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <span>
              © 2026 tickiot. All rights reserved.
            </span>
            {' '}
            <span>
              <a href="#" style={{ color: "#41526B" }}>
                Privacy
              </a>
              {' '}
              ·
              {' '}
              <a href="#" style={{ color: "#41526B" }}>
                Terms
              </a>
              {' '}
              ·
              {' '}
              <a href="#" style={{ color: "#41526B" }}>
                Sitemap
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
