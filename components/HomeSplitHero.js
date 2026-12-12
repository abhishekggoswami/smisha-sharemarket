'use client';
import { useEffect, useState } from 'react';
import './BullReviewHero.css';

const candles = [418,391,355,373,318,290,307,256,274,218,235,178,196,143,159,110,126,76];
export default function HomeSplitHero() {
  const [animate,setAnimate] = useState(false);
  const [finished,setFinished] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer, started = false;
    const start = () => { if(started || mq.matches) return; started = true; setAnimate(true); timer = window.setTimeout(() => setFinished(true), 4800); };
    window.addEventListener('smisha-loader-complete',start,{once:true});
    if(window.__SMISHA_LOADER_COMPLETE__ || !document.querySelector('.smisha-loader')) start();
    const safeguard = window.setTimeout(start,5000);
    return () => {clearTimeout(timer);clearTimeout(safeguard);window.removeEventListener('smisha-loader-complete',start);};
  },[]);
  return <section className="bull-review-hero" aria-labelledby="bull-review-title">
    <div className="bull-review-stage" aria-hidden="true">
      <svg className="bull-review-market" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="br-gold" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#a77b24"/><stop offset=".5" stopColor="#fff2c4"/><stop offset="1" stopColor="#D4AF37"/></linearGradient>
          <linearGradient id="br-bars" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#4CB5B5" stopOpacity="0"/><stop offset="1" stopColor="#c5e8d7" stopOpacity=".66"/></linearGradient>
          <filter id="br-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
        </defs>
        {candles.map((y,i)=><g key={i} opacity={.48+i*.025}><path d={`M ${70+i*39} ${y-19} v 79`} stroke={i%3===0?'#efd59a':'#b4dcd3'} strokeWidth="2"/><rect x={60+i*39} y={y} width="20" height={35+(i%4)*5} fill={i%3===0?'url(#br-gold)':'#92d3bb'}/><rect x={60+i*39} y={570-(i%4)*13-i*9} width="22" height={45+(i%4)*13+i*9} fill="url(#br-bars)"/></g>)}
        <path d="M58 455 C190 412 225 338 310 332 S405 209 495 238 S643 180 744 56" stroke="#f8d66e" strokeWidth="10" fill="none" filter="url(#br-glow)"/>
        <path d="M58 455 C190 412 225 338 310 332 S405 209 495 238 S643 180 744 56" stroke="url(#br-gold)" strokeWidth="3.5" fill="none"/>
        <path d="M711 65 L757 39 L745 91 Z" fill="#fff2c4"/>
      </svg>
      <picture className="bull-review-art">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/home-hero/bull-review4-poster.svg"/>
        <img src={animate&&!finished?'/assets/home-hero/bull-motion.webp':finished?'/assets/home-hero/bull-final.webp':'/assets/home-hero/bull-start.webp'} onError={e=>{if(!e.currentTarget.src.endsWith('bull-review4-poster.svg'))e.currentTarget.src='/assets/home-hero/bull-review4-poster.svg';}} alt="" fetchPriority="high"/>
      </picture>
    </div>
    <div className="bull-review-copy">
      <p className="bull-review-kicker">Pune’s leading share market academy</p>
      <h1 id="bull-review-title">Pune learns to trade <em>with Smisha,</em> then trades with confidence.</h1>
      <p className="bull-review-description">Live market classes, expert mentorship, and risk-first training for Pune learners.</p>
      <a href="/contact" className="bull-review-cta"><i className="fa-regular fa-calendar" aria-hidden="true"/> Get your free consultation <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a>
    </div>
    <svg className="bull-review-ribbon" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="br-ribbon"><stop stopColor="#e2c67e"/><stop offset=".3" stopColor="#fff5d9"/><stop offset=".65" stopColor="#b58b31"/><stop offset="1" stopColor="#f7e2a9"/></linearGradient></defs><path d="M0 65 C250 240 620 105 840 112 S1240 130 1440 0 L1440 60 C1210 210 1060 125 835 150 S260 280 0 120Z" fill="url(#br-ribbon)"/><path d="M0 65 C250 240 620 105 840 112 S1240 130 1440 0" fill="none" stroke="#fff4d6" strokeWidth="2"/></svg>
  </section>;
}
