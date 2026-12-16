import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const mailto = (subject) => `mailto:sales@tickiot.com?subject=${encodeURIComponent(subject)}`;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fades each section's content in as it scrolls into view, on every page. */
export function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px 0px' });

    const targets = [...document.querySelectorAll('section > .wrap')]
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    targets.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => el.classList.remove('reveal', 'reveal-in'));
    };
  }, [pathname]);

  return null;
}

/** Counts up to a value such as "240+" the first time it is seen. */
export function CountUp({ value }) {
  const [, number, suffix] = value.match(/^(\d+)(.*)$/);
  const [shown, setShown] = useState(Number(number));
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1400, 1);
        setShown(Math.round(Number(number) * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      setShown(0);
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [number]);

  return <span ref={ref}>{shown}{suffix}</span>;
}

/** Quote prompt that follows the reader, hidden at the top and near the footer. */
export function StickyCta() {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const update = () => {
      const fromBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setShow(window.scrollY > 700 && fromBottom > 700);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  return (
    <div className={show ? 'cta-bar show' : 'cta-bar'}>
      <span>Planning a Deployment?</span>
      <a className="btn btn-primary" href={mailto('Talk to an expert')}>Talk to an Expert</a>
    </div>
  );
}
