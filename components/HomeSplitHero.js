'use client';
import { useEffect, useState } from 'react';
import './BullReviewHero.css';

// Decorative market illustration, not live price data.
const candles = [
 [100,424,22,0],[119,397,28,1],[138,370,21,0],[157,348,25,0],
 [176,322,26,1],[195,295,24,0],[214,274,21,0],[233,287,18,1],
 [252,269,26,1],[271,252,21,0],[290,266,23,1],[309,235,31,0],
 [328,215,24,0],[347,198,25,0],[366,173,29,1],[385,189,24,1],
 [404,205,22,1],[423,194,13,0],[442,169,25,0],[461,149,29,0],
 [480,124,26,0],[499,105,24,0],[518,121,26,1],[537,103,24,0],
 [556,91,26,0],[575,108,27,1],[594,93,31,0],[613,73,23,0],
 [632,88,25,1],[651,70,31,1]
];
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
      <svg className="bull-review-market" viewBox="0 0 800 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="br-gold" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#a77b24"/><stop offset=".5" stopColor="#fff2c4"/><stop offset="1" stopColor="#D4AF37"/></linearGradient>
          <linearGradient id="br-bars" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#b4e3bc" stopOpacity="0"/><stop offset="1" stopColor="#d2f0c9" stopOpacity=".75"/></linearGradient>
          <linearGradient id="br-candle" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d0f2cd"/><stop offset="1" stopColor="#63a889" stopOpacity=".55"/></linearGradient>
          <linearGradient id="br-chart-line" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#d5b55e" stopOpacity="0"/><stop offset=".35" stopColor="#f1d482"/><stop offset=".68" stopColor="#fff8dd"/><stop offset="1" stopColor="#fffbe6"/></linearGradient>
          <filter id="br-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
        </defs>
        {Array.from({length:17},(_,i)=>{const h=[30,52,42,72,91,76,122,95,133,150,115,162,131,177,202,229,263][i];return <rect key={'volume'+i} x={112+i*38} y={590-h} width="18" height={h} fill="url(#br-bars)" opacity={.42+i*.026}/>;})}
        {candles.map(([x,y,h,gold],i)=><g key={i} transform={`translate(${x*1.07+26} ${y})`} opacity={Math.min(.93,.39+i*.023)}><path d={`M0 ${-9-(i%4)*4}V${h+9+(i%3)*4}`} stroke={gold?'#f7dfab':'#c5e7ce'} strokeWidth="1"/><rect x="-5.5" y="0" width="11" height={h} fill={gold?'url(#br-gold)':'url(#br-candle)'}/></g>)}
        <path d="M85 488 C152 475 180 396 232 368 C275 343 291 365 326 338 C380 298 407 230 459 226 C509 221 526 257 572 219 C622 178 650 121 731 48" stroke="#f8d66e" strokeWidth="7" fill="none" filter="url(#br-glow)" opacity=".85"/>
        <path d="M85 488 C152 475 180 396 232 368 C275 343 291 365 326 338 C380 298 407 230 459 226 C509 221 526 257 572 219 C622 178 650 121 731 48" stroke="url(#br-chart-line)" strokeWidth="2.2" fill="none"/>
        <path d="M713 43 L744 25 L737 60 Z" fill="#fffbe5" filter="url(#br-glow)"/>
        <path d="M713 43 L744 25 L737 60 Z" fill="#fffbe5"/>
      </svg>
      <picture className="bull-review-art">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/home-hero/bull-final.webp"/>
        <img src={animate&&!finished?'/assets/home-hero/bull-motion.webp':finished?'/assets/home-hero/bull-final.webp':'/assets/home-hero/bull-start.webp'} onError={e=>{if(!e.currentTarget.src.endsWith('bull-review4-poster.svg'))e.currentTarget.src='/assets/home-hero/bull-review4-poster.svg';}} alt="" fetchPriority="high"/>
      </picture>
      <div className="bull-review-ground-haze" />
      <svg className="bull-review-stage-trim" viewBox="0 0 800 600" preserveAspectRatio="none"><defs><linearGradient id="br-trim" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#faf8f3" stopOpacity="0"/><stop offset=".34" stopColor="#eddbad" stopOpacity=".44"/><stop offset=".68" stopColor="#fff2ce"/><stop offset=".88" stopColor="#d4b161"/><stop offset="1" stopColor="#fff7e2"/></linearGradient><pattern id="br-trim-lines" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M0 0H2.5" stroke="#fff" strokeWidth=".5" strokeOpacity=".32"/></pattern></defs><path d="M0 600 C121 407 234 151 441 0 H520 C278 119 165 396 25 600Z" fill="url(#br-trim)"/><path d="M0 600 C121 407 234 151 441 0 H520 C278 119 165 396 25 600Z" fill="url(#br-trim-lines)"/><path d="M25 600 C165 396 278 119 520 0" stroke="#fff0bb" strokeWidth="1" fill="none" opacity=".78"/></svg>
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
      <path d="M0 48 C208 210 410 253 695 177 C917 119 1060 189 1267 128 Q1450 65 1600 0 L1600 240 H0Z" fill="url(#br-base)"/>
      <path d="M0 48 C208 210 410 253 695 177 C917 119 1060 189 1267 128 Q1450 65 1600 0 L1600 53 Q1452 112 1278 158 C1065 215 917 151 704 203 C420 280 205 262 0 100Z" fill="url(#br-silk)"/>
      <path d="M0 48 C208 210 410 253 695 177 C917 119 1060 189 1267 128 Q1450 65 1600 0 L1600 53 Q1452 112 1278 158 C1065 215 917 151 704 203 C420 280 205 262 0 100Z" fill="url(#br-fibers)"/>
      <path d="M670 240 C850 154 1050 204 1267 128 Q1450 65 1600 0 L1600 65 Q1430 104 1278 166 C1050 248 900 182 806 240Z" fill="url(#br-ribbon)"/>
      <path d="M670 240 C850 154 1050 204 1267 128 Q1450 65 1600 0" stroke="#fff5d4" strokeWidth="6" opacity=".8" filter="url(#br-ribbon-glow)" fill="none"/>
      <path d="M0 48 C208 210 410 253 695 177 C917 119 1060 189 1267 128 Q1450 65 1600 0" stroke="#fff9e4" strokeWidth="1.8" fill="none"/>
      <path d="M670 240 C850 154 1050 204 1267 128 Q1450 65 1600 0" stroke="#fff9e4" strokeWidth="1.8" fill="none"/>
    </svg>
  </section>;
}
