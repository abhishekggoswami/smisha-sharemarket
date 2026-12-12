'use client';
import { useEffect, useState } from 'react';
import './BullReviewHero.css';

// Decorative market illustration, not live price data.
const candles = [[202,346,24,0],[223,325,20,0],[246,315,19,1],[268,293,29,0],[279,263,30,1],[299,247,22,0],[318,226,25,0],[337,193,22,0],[357,190,18,1],[374,208,18,1],[394,195,20,0],[414,177,25,0],[435,148,31,1],[455,143,21,0],[475,127,21,0],[494,116,26,0],[516,117,27,1],[537,148,27,1],[554,168,21,1],[572,154,12,0],[588,127,27,0],[606,103,32,0],[626,80,22,0],[646,80,27,1],[665,98,24,0],[686,82,25,1],[707,69,30,1]];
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
        {[22,33,44,62,79,94,126,143,154,163,180,199,213,239,267].map((h,i)=><rect key={'volume'+i} x={146+i*44} y={566-h} width="19" height={h} fill="url(#br-bars)" opacity={.37+i*.032}/> )}
        {candles.map(([x,y,h,gold],i)=><g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(.96,.45+i*.025)}><path d={`M0 ${-9-(i%4)*4}V${h+9+(i%3)*4}`} stroke={gold?'#f7dfab':'#c5e7ce'} strokeWidth="1"/><rect x="-6.5" y="0" width="13" height={h} fill={gold?'url(#br-gold)':'url(#br-candle)'}/></g>)}
        <path d="M170 414 C212 370 260 293 306 274 C337 263 360 278 397 249 C429 224 458 175 494 181 C536 187 550 204 591 176 C630 151 666 92 724 42" stroke="#f8d66e" strokeWidth="7" fill="none" filter="url(#br-glow)" opacity=".85"/>
        <path d="M170 414 C212 370 260 293 306 274 C337 263 360 278 397 249 C429 224 458 175 494 181 C536 187 550 204 591 176 C630 151 666 92 724 42" stroke="url(#br-chart-line)" strokeWidth="2.2" fill="none"/>
        <path d="M704 37 L738 19 L730 54 Z" fill="#fffbe5" filter="url(#br-glow)"/>
        <path d="M704 37 L738 19 L730 54 Z" fill="#fffbe5"/>
      </svg>
      <div className="bull-review-rock-extension" />
      <picture className="bull-review-art">
        <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/home-hero/bull-final.webp"/>
        <img src={animate&&!finished?'/assets/home-hero/bull-motion.webp':finished?'/assets/home-hero/bull-final.webp':'/assets/home-hero/bull-start.webp'} onError={e=>{if(!e.currentTarget.src.endsWith('bull-review4-poster.svg'))e.currentTarget.src='/assets/home-hero/bull-review4-poster.svg';}} alt="" fetchPriority="high"/>
      </picture>
      <div className="bull-review-ground-haze" />
      <svg className="bull-review-stage-trim" viewBox="0 0 800 600" preserveAspectRatio="none"><defs><linearGradient id="br-trim" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#faf8f3" stopOpacity="0"/><stop offset=".34" stopColor="#eddbad" stopOpacity=".44"/><stop offset=".68" stopColor="#fff2ce"/><stop offset=".88" stopColor="#d4b161"/><stop offset="1" stopColor="#fff7e2"/></linearGradient><pattern id="br-trim-lines" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M0 0H2.5" stroke="#fff" strokeWidth=".5" strokeOpacity=".32"/></pattern></defs><path d="M0 600 C110 408 205 151 380 0 H464 C241 136 123 421 20 600Z" fill="url(#br-trim)"/><path d="M0 600 C110 408 205 151 380 0 H464 C241 136 123 421 20 600Z" fill="url(#br-trim-lines)"/><path d="M20 600 C123 421 241 136 464 0" stroke="#fff0bb" strokeWidth="1" fill="none" opacity=".78"/></svg>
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
