import { useEffect, useState } from 'react';
import SmartLink from './SmartLink.jsx';
import { logos, slides, stories } from '../data/home.js';

export function PillLink({ href, children, variant = 'dark' }) {
  return (
    <SmartLink href={href} className={`pill pill-${variant}`}>
      {children}
      <span className="pill-arrow" aria-hidden="true">→</span>
    </SmartLink>
  );
}


/** Large hero product that cycles through the slides, with its caption card. */
export function HeroStage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <div className="wrap hero-stage">
      <div className="hero-side">
        <div className="seals">
          {[0, 2, 3, 5].map((k) => logos[k]).map((l) => <span key={l.name}><img src={l.img} alt={l.name} /></span>)}
        </div>
        <p><b>Carrier Certified</b> · T-Mobile, AT&amp;T, Verizon</p>
        <p><b>U.S.-based</b> · since 2020</p>
      </div>
      <div className="hero-product">
        <img key={slide.img} src={slide.img} alt={slide.name} />
      </div>
      <div className="hero-side hero-card">
        <div className="eyebrow">{slide.tag}</div>
        <p>{slide.name}</p>
        <div className="dots">
          {slides.map((s, k) => (
            <button key={s.name} type="button" className={k === index ? 'on' : ''} onClick={() => setIndex(k)} aria-label={'Show ' + s.name} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Sliding story cards: advances on its own, with the neighbouring stories peeking in at the sides. */
export function StoryCarousel() {
  const count = stories.length;
  const [{ index, last }, setState] = useState({ index: 0, last: 0 });
  const [paused, setPaused] = useState(false);

  const go = (to) => setState((s) => ({ index: (to + count) % count, last: s.index }));

  // restarts after every change, so a manual click gets the full delay
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => go(index + 1), 4000);
    return () => clearTimeout(timer);
  }, [index, paused]);

  // position of card k relative to the centre card, from -3 to 2
  const offset = (k, centre) => ((k - centre + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
  const story = stories[index];
  const hold = { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false) };

  return (
    <div onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="slider">
        {stories.map((s, k) => {
          const at = offset(k, index);
          // a card wrapping round to the other end moves instantly, out of sight
          const jumps = Math.abs(at - offset(k, last)) > 1;
          return (
            <article
              key={s.cap}
              className={'slide' + (at === 0 ? ' current' : '') + (jumps ? ' jump' : '')}
              style={{ '--at': at }}
              aria-hidden={at !== 0}
              onClick={at === 0 ? undefined : () => go(k)}
            >
              <img src={s.img} alt={s.cap} style={{ objectPosition: s.pos }} />
              {s.stat && (
                <div className="chip">
                  <div className="chip-v">{s.stat}</div>
                  <div className="chip-t">{s.statl}</div>
                </div>
              )}
              <div className="main-text">
                <div>
                  <p>{s.tag}</p>
                  <h3>{s.h}</h3>
                  <p><b>{s.cap}</b> · {s.sub}</p>
                </div>
                <a href="#" className="pill pill-light" tabIndex={at === 0 ? 0 : -1}>
                  {s.cta.replace(' →', '')}
                  <span className="pill-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          );
        })}
        <button type="button" className="round slide-prev" onClick={() => go(index - 1)} aria-label="Previous story">←</button>
        <button type="button" className="round round-dark slide-next" onClick={() => go(index + 1)} aria-label="Next story">→</button>
      </div>
      <div className="wrap story-body" {...hold}>
        <p className="story-intro">{story.intro}</p>
        <div className="grid-3 story-facts">
          <div><b>The Challenge</b><p>{story.ch}</p></div>
          <div><b>The Solution</b><p>{story.so}</p></div>
          <div><b>The Result</b><p>{story.re}</p></div>
        </div>
        <p className="story-intro"><b>{story.nt}</b> {story.nd}</p>
        <div className="story-count">Case study {index + 1} of {count}</div>
      </div>
    </div>
  );
}
