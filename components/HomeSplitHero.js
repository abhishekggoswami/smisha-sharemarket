'use client';
import { useEffect, useState } from 'react';
import './BullReviewHero.css';

const candles = [440,407,365,383,323,295,261,283,249,215,232,185,153,180,131,109,125,78,60,94,47];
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
          <linearGradient id="br-bars" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#b4e3bc" stopOpacity="0"/><stop offset="1" stopColor="#d2f0c9" stopOpacity=".75"/></linearGradient>
          <linearGradient id="br-candle" x2="0" y2="1"><stop stopColor="#d6f5c9"/><stop offset="1" stopColor="#71bd9a" stopOpacity=".62"/></linearGradient>
          <filter id="br-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
        </defs>
        {candles.map((y,i)=><g key={i} opacity={.38+i*.027}><path d={`M ${49+i*35} ${y-15} v 65`} stroke={i%3===0?'#f0d59a':'#c8e9cc'} strokeWidth="1.5"/><rect x={41+i*35} y={y} width="16" height={24+(i%4)*7} fill={i%3===0?'url(#br-gold)':'url(#br-candle)'}/><rect x={39+i*35} y={595-(i%4)*12-i*7} width="21" height={40+(i%4)*12+i*7} fill="url(#br-bars)"/></g>)}
        <path d="M63 451 C156 399 204 349 278 354 S374 224 449 240 S577 286 741 43" stroke="#f8d66e" strokeWidth="10" fill="none" filter="url(#br-glow)"/>
        <path d="M63 451 C156 399 204 349 278 354 S374 224 449 240 S577 286 741 43" stroke="url(#br-gold)" strokeWidth="2.4" fill="none"/>
        <path d="M706 59 L752 26 L739 78 Z" fill="#fff2c4"/>
      </svg>
      <picture className="bull-review-art">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/home-hero/bull-final.webp"/>
        <img src={animate&&!finished?'/assets/home-hero/bull-motion.webp':finished?'/assets/home-hero/bull-final.webp':'/assets/home-hero/bull-start.webp'} onError={e=>{if(!e.currentTarget.src.endsWith('bull-review4-poster.svg'))e.currentTarget.src='/assets/home-hero/bull-review4-poster.svg';}} alt="" fetchPriority="high"/>
      </picture>
      <div className="bull-review-ground-haze" />
    </div>
    <div className="bull-review-copy">
      <p className="bull-review-kicker">Pune’s leading share market academy</p>
      <h1 id="bull-review-title"><span>Pune learns to trade</span> <span><em>with Smisha,</em> then</span> <span>trades with confidence.</span></h1>
      <p className="bull-review-description">Live market classes, expert mentorship, and risk-first training for Pune learners.</p>
      <a href="/contact" className="bull-review-cta"><i className="fa-regular fa-calendar" aria-hidden="true"/> Get your free consultation <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a>
    </div>
    <svg className="bull-review-ribbon" viewBox="0 0 1600 240" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="br-ribbon" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8ead0"/><stop offset=".22" stopColor="#fffaf0"/><stop offset=".47" stopColor="#e5c47a"/><stop offset=".65" stopColor="#b58932"/><stop offset=".83" stopColor="#fff3cc"/><stop offset="1" stopColor="#d4af59"/></linearGradient>
        <linearGradient id="br-silk" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#fffcf2"/><stop offset=".43" stopColor="#f3e3bf"/><stop offset=".75" stopColor="#fef8e7"/><stop offset="1" stopColor="#d2af59"/></linearGradient>
        <linearGradient id="br-base" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#faf8f3"/><stop offset=".38" stopColor="#faf8f3"/><stop offset=".64" stopColor="#1b5e45"/><stop offset="1" stopColor="#0a2e2e"/></linearGradient>
        <pattern id="br-fibers" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M0 0H3" stroke="#fff" strokeOpacity=".27" strokeWidth=".65"/></pattern>
        <filter id="br-ribbon-glow"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <path d="M0 70 C215 225 423 216 686 175 C900 133 1080 220 1300 123 Q1480 64 1600 0 L1600 240 H0Z" fill="url(#br-base)"/>
      <path d="M0 70 C215 225 423 216 686 175 C900 133 1080 220 1300 123 Q1480 64 1600 0 L1600 45 Q1430 114 1310 158 C1075 250 925 162 690 205 C422 255 200 254 0 112Z" fill="url(#br-silk)"/>
      <path d="M0 105 C220 253 440 238 700 197 C930 149 1085 232 1310 147 Q1460 90 1600 29 L1600 67 Q1460 113 1310 172 C1090 257 925 174 706 223 C425 270 190 262 0 137Z" fill="url(#br-ribbon)"/>
      <path d="M0 70 C215 225 423 216 686 175 C900 133 1080 220 1300 123 Q1480 64 1600 0 L1600 45 Q1430 114 1310 158 C1075 250 925 162 690 205 C422 255 200 254 0 112Z" fill="url(#br-fibers)"/>
      <path d="M0 70 C215 225 423 216 686 175 C900 133 1080 220 1300 123 Q1480 64 1600 0" stroke="#fff5d4" strokeWidth="7" opacity=".66" filter="url(#br-ribbon-glow)" fill="none"/>
      <path d="M0 70 C215 225 423 216 686 175 C900 133 1080 220 1300 123 Q1480 64 1600 0" stroke="#fff9e4" strokeWidth="2" fill="none"/>
    </svg>
  </section>;
}
