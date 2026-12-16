import SmartLink from './SmartLink.jsx';

/** Scrolling announcement strip. It pauses on hover. */
export default function Ticker() {
  // two identical halves, so the -50% scroll loops without a gap
  const half = (hidden) => (
    <div className="ticker-half" aria-hidden={hidden || undefined}>
      {[0, 1, 2].map((k) => (
        <SmartLink key={k} href="/products/rc500" tabIndex={hidden || k > 0 ? -1 : 0}>
          New: RC500 5G Router · Built for performance. Designed for critical connectivity.
          <b>Learn More →</b>
        </SmartLink>
      ))}
    </div>
  );

  return (
    <div className="ticker">
      <div className="ticker-track">
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}
