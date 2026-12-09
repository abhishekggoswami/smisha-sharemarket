'use client';

import { useEffect, useRef, useState } from 'react';
import SplitText from './SplitText';

const slides = [
  {
    image: '/assets/home-hero/eon-free-zone.webp',
    number: '01.',
    label: 'Live Classes',
    description: 'Learn directly from live market sessions and real chart discussions.',
    href: '/courses',
  },
];

const textSlides = [
  {
    heading: ['Learn markets.', 'Trade with clarity.'],
    description: 'Live market classes, expert mentorship, and risk-first training for decisions you can stand behind.',
  },
  {
    heading: ['Build confidence.', 'Trade with discipline.'],
    description: 'Practical guidance and clear frameworks to help you make calmer, better-informed market decisions.',
  },
  {
    heading: ['Learn by doing.', 'Invest with purpose.'],
    description: 'Turn market concepts into a repeatable process with hands-on classes and experienced support.',
  },
];

const socialLinks = [
  ['Facebook', 'fa-facebook-f', 'https://www.facebook.com/SmishaShareMarketClasses'],
  ['Instagram', 'fa-instagram', 'https://www.instagram.com/smisha_share_market'],
  ['YouTube', 'fa-youtube', 'https://www.youtube.com/@smishasharemarket'],
  ['LinkedIn', 'fa-linkedin-in', 'https://in.linkedin.com/company/smishasharemarket'],
];

export default function HomeSplitHero() {
  const [active, setActive] = useState(0);
  const [activeText, setActiveText] = useState(0);
  const [textPhase, setTextPhase] = useState('visible');
  const [introReady, setIntroReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const textTransitionFrame = useRef();
  const slide = slides[active];
  const textSlide = textSlides[activeText];

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const start = () => setIntroReady(true);
    window.addEventListener('smisha-loader-complete', start, { once: true });
    if (window.__SMISHA_LOADER_COMPLETE__ || !document.querySelector('.smisha-loader')) start();
    const safeguard = window.setTimeout(start, 5000);
    return () => { window.removeEventListener('smisha-loader-complete', start); window.clearTimeout(safeguard); };
  }, []);

  useEffect(() => {
    if (!introReady || reducedMotion || slides.length < 2) return undefined;
    // Leave enough time for the photo's slow zoom cycle to feel intentional.
    const timer = window.setTimeout(() => setActive(index => (index + 1) % slides.length), 11000);
    return () => window.clearTimeout(timer);
  }, [introReady, active, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) { setTextPhase('visible'); return undefined; }
    if (!introReady) return undefined;

    let hideTimer;
    let revealTimer;
    const timer = window.setInterval(() => {
      setTextPhase('leaving');
      hideTimer = window.setTimeout(() => setTextPhase('hidden'), 500);
      revealTimer = window.setTimeout(() => {
        setActiveText(index => (index + 1) % textSlides.length);
        setTextPhase('entering');
        textTransitionFrame.current = window.requestAnimationFrame(() => setTextPhase('visible'));
      }, 1050);
    }, 6500);

    return () => {
      window.clearInterval(timer);
      window.clearTimeout(hideTimer);
      window.clearTimeout(revealTimer);
      window.cancelAnimationFrame(textTransitionFrame.current);
    };
  }, [introReady, reducedMotion]);

  const choose = (direction) => setActive(index => (index + direction + slides.length) % slides.length);

  return (
    <section className={`sattva-hero ${introReady ? 'home-split-hero--intro-ready' : 'home-split-hero--intro-waiting'}`} aria-labelledby="home-split-title" aria-roledescription={slides.length > 1 ? 'carousel' : undefined}>
      <div className="sattva-hero-images" aria-hidden="true">
        {slides.map((item, index) => <img key={item.image} className={`sattva-hero-image${index === active ? ` is-active${introReady ? ' is-zooming' : ''}` : ''}`} src={item.image} alt="" fetchPriority={index === 0 ? 'high' : 'low'} />)}
      </div>
      <div key={active} className="sattva-hero-shade" aria-hidden="true" />
      <div className="sattva-hero-content">
        <div className={`home-split-copy home-split-copy--${textPhase}`}>
          <p className="home-split-kicker">Pune&apos;s share market academy</p>
          <h1 id="home-split-title">
            {introReady ? <SplitText
              text={textSlide.heading[0]}
              className="home-split-heading-line"
              delay={22}
              duration={0.62}
              effect="rise"
              splitType="words, chars"
              staggerFrom="start"
              mask={false}
            /> : <span className="home-split-heading-line">{textSlide.heading[0]}</span>}
            {introReady ? <SplitText
              text={textSlide.heading[1]}
              highlightWords="1,2"
              className="home-split-heading-line home-split-heading-accent"
              delay={22}
              duration={0.62}
              effect="rise"
              splitType="words, chars"
              staggerFrom="start"
              mask={false}
            /> : <span className="home-split-heading-line home-split-heading-accent">{textSlide.heading[1].split(' ')[0]} <em className="heading-gold">{textSlide.heading[1].split(' ').slice(1).join(' ')}</em></span>}
          </h1>
          <p>{textSlide.description}</p>
          <a className="home-split-cta" href="/contact" aria-label="Book a free consultation"><span className="glass-button-label" aria-hidden="true"><span>Book a free consultation</span><span>Let’s talk about your goals</span></span><i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
        </div>
        <div className="sattva-hero-details" aria-live="polite">
          <span>{slide.number}</span> <strong>{slide.label}</strong>
          <p>{slide.description}</p>
          <a href={slide.href}>Read More <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
        </div>
      </div>
      <div className="sattva-hero-socials" aria-label="Follow Smisha Share Market">
        {socialLinks.map(([name, icon, href]) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}><i className={`fa-brands ${icon}`} aria-hidden="true" /></a>)}
      </div>
      {slides.length > 1 && <div className="sattva-hero-count" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</div>}
      {slides.length > 1 && <div className="sattva-hero-controls" role="group" aria-label="Choose a market image">
        <button className="sattva-hero-arrow" type="button" onClick={() => choose(-1)} aria-label="Show previous market image">&#8249;</button>
        <div className="sattva-hero-dots">
          {slides.map((item, index) => <button key={item.image} type="button" className={index === active ? 'is-active' : ''} aria-label={`Show ${item.label} image`} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)} />)}
        </div>
        <button className="sattva-hero-arrow" type="button" onClick={() => choose(1)} aria-label="Show next market image">&#8250;</button>
      </div>}
      <div className="sattva-hero-rail" aria-hidden="true">{slide.label}</div>
    </section>
  );
}
