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
        {candles.map(([x,y,h,gold],i)=><g key={i} transform={`translate(${x*1.04+27} ${y*.88+8})`} opacity={Math.min(.93,.39+i*.023)}><path d={`M0 ${-9-(i%4)*4}V${h+9+(i%3)*4}`} stroke={gold?'#f7dfab':'#c5e7ce'} strokeWidth="1"/><rect x="-5.5" y="0" width="11" height={h} fill={gold?'url(#br-gold)':'url(#br-candle)'}/></g>)}
        <path d="M85 462 C152 449 180 361 232 333 C275 308 291 330 326 302 C380 258 407 196 459 195 C509 192 526 229 572 192 C622 153 650 104 731 42" stroke="#f8d66e" strokeWidth="7" fill="none" filter="url(#br-glow)" opacity=".85"/>
        <path d="M85 462 C152 449 180 361 232 333 C275 308 291 330 326 302 C380 258 407 196 459 195 C509 192 526 229 572 192 C622 153 650 104 731 42" stroke="url(#br-chart-line)" strokeWidth="2.2" fill="none"/>
        <path d="M713 38 L744 19 L737 54 Z" fill="#fffbe5" filter="url(#br-glow)"/>
        <path d="M713 38 L744 19 L737 54 Z" fill="#fffbe5"/>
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
    <svg className="bull-review-ribbon" viewBox="0 0 1600 280" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="br-ivory-wave" x1="0" y1="0" x2="0.9" y2="1"><stop stopColor="#f1e4c7"/><stop offset=".3" stopColor="#faf5e9"/><stop offset=".68" stopColor="#fffdf4"/><stop offset="1" stopColor="#fff0c5"/></linearGradient>
        <linearGradient id="br-gold-wave" x1="0" y1="1" x2="0.75" y2="0"><stop stopColor="#a77b29"/><stop offset=".24" stopColor="#d4b56c"/><stop offset=".5" stopColor="#f6e4b1"/><stop offset=".68" stopColor="#ba913c"/><stop offset=".84" stopColor="#fff0bd"/><stop offset="1" stopColor="#d7b66d"/></linearGradient>
        <linearGradient id="br-green-wave" x1="0" y1="0" x2="1" y2=".4"><stop stopColor="#226b4b"/><stop offset=".58" stopColor="#1b5e45"/><stop offset="1" stopColor="#0e3c31"/></linearGradient>
        <linearGradient id="br-filament" x1="0" x2="1"><stop stopColor="#f9eac7" stopOpacity=".06"/><stop offset=".55" stopColor="#e5c674" stopOpacity=".65"/><stop offset="1" stopColor="#fff0be"/></linearGradient>
        <radialGradient id="br-flare"><stop stopColor="#fffbe8" stopOpacity=".95"/><stop offset=".25" stopColor="#fff1b8" stopOpacity=".58"/><stop offset="1" stopColor="#f8cf69" stopOpacity="0"/></radialGradient>
        <pattern id="br-ribbon-grain" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><path d="M0 0H2.5" stroke="#fff" strokeOpacity=".20" strokeWidth=".5"/></pattern>
        <clipPath id="br-gold-wave-clip"><path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 73 C1443 117 1358 174 1200 231 C1056 282 920 207 822 280Z"/></clipPath>
      </defs>
      {/* Ivory wave continues into the left foreground; emerald is introduced only from the gold crossing. */}
      <path d="M0 120 C165 242 355 283 568 240 C756 202 849 192 1020 205 C1224 222 1426 125 1600 0 L1600 280 H0Z" fill="#faf8f3"/>
      <path d="M0 120 C165 242 355 283 568 240 C756 202 849 192 1020 205 C1224 222 1426 125 1600 0 L1600 42 C1429 160 1247 249 1018 225 C835 208 761 231 570 262 C354 297 150 281 0 160Z" fill="url(#br-ivory-wave)"/>
      <path d="M0 120 C165 242 355 283 568 240 C756 202 849 192 1020 205 C1224 222 1426 125 1600 0 L1600 42 C1429 160 1247 249 1018 225 C835 208 761 231 570 262 C354 297 150 281 0 160Z" fill="url(#br-ribbon-grain)" opacity=".65"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 280Z" fill="url(#br-green-wave)"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 73 C1443 117 1358 174 1200 231 C1056 282 920 207 822 280Z" fill="url(#br-gold-wave)"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 73 C1443 117 1358 174 1200 231 C1056 282 920 207 822 280Z" fill="url(#br-ribbon-grain)"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0" stroke="#fff8dc" strokeWidth="2.3" fill="none"/>
      {Array.from({length:5},(_,j)=><path key={j} d={`M${595+j*10} 280 C810 ${176+j*3} 953 ${207+j*3} 1118 ${201+j*2} C1310 ${197+j*2} 1461 ${73+j*3} 1600 ${j*5}`} stroke="url(#br-filament)" strokeWidth=".65" fill="none" opacity=".7"/>)}
      <path d="M1018 280 C1218 244 1430 143 1600 78" stroke="#d3bc75" strokeWidth=".8" opacity=".5" fill="none"/>
      <g clipPath="url(#br-gold-wave-clip)"><ellipse cx="868" cy="215" rx="82" ry="26" fill="url(#br-flare)"/><ellipse cx="1390" cy="139" rx="90" ry="25" fill="url(#br-flare)" transform="rotate(-27 1390 139)"/></g>
    </svg>
  </section>;
}
