'use client';
import { useEffect, useState } from 'react';
import { homeHeroCopyMarkup } from './home-hero-copy';

// Decorative market illustration, not live price data.
const candles = [[202,346,24,0],[223,325,20,0],[246,315,19,1],[268,293,29,0],[279,263,30,1],[299,247,22,0],[318,226,25,0],[337,193,22,0],[357,190,18,1],[374,208,18,1],[394,195,20,0],[414,177,25,0],[435,148,31,1],[455,143,21,0],[475,127,21,0],[494,116,26,0],[516,117,27,1],[537,148,27,1],[554,168,21,1],[572,154,12,0],[588,127,27,0],[606,103,32,0],[626,80,22,0],[646,80,27,1],[665,98,24,0],[686,82,25,1],[707,69,30,1]];
export default function HomeSplitHero() {
  const [animate,setAnimate] = useState(false);
  const [motionReady,setMotionReady] = useState(false);
  useEffect(() => {
    const page = document.querySelector('.landing-page');
    const header = page?.querySelector('.global-navbar');
    const strip = page?.querySelector('.home-offer-strip');
    if (!page || !header || !strip || !('ResizeObserver' in window)) return;
    const measure = () => {
      page.style.setProperty('--home-viewport-header', `${header.getBoundingClientRect().height}px`);
      const fullscreen = Boolean(document.fullscreenElement) || (window.innerWidth >= screen.width - 2 && window.innerHeight >= screen.height - 2);
      page.classList.toggle('is-browser-fullscreen', fullscreen);
      page.style.setProperty('--home-viewport-strip', `${strip.getBoundingClientRect().height}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(strip);
    window.addEventListener('resize', measure);
    document.addEventListener('fullscreenchange', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('fullscreenchange', measure);
      page.classList.remove('is-browser-fullscreen');
      page.style.removeProperty('--home-viewport-header');
      page.style.removeProperty('--home-viewport-strip');
    };
  }, []);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let started = false;
    let motionTimer;
    const start = () => {
      if (started || mq.matches) return;
      started = true;
      fetch('/assets/home-hero/bull-blue-screen-cutout.webp', { cache: 'force-cache', priority: 'low' }).catch(() => {});
      motionTimer = window.setTimeout(() => setAnimate(true), 2000);
    };
    window.addEventListener('smisha-loader-complete',start,{once:true});
    if(window.__SMISHA_LOADER_COMPLETE__ || !document.querySelector('.smisha-loader')) start();
    const safeguard = window.setTimeout(() => { if (!document.querySelector('.smisha-loader')) start(); }, 5000);
    return () => {clearTimeout(motionTimer);clearTimeout(safeguard);window.removeEventListener('smisha-loader-complete',start);};
  },[]);
  return <section className="bull-review-hero" aria-labelledby="bull-review-title">
    <span className="page-hero-sunlight" aria-hidden="true"><span /></span>
    <div className="bull-review-stage" aria-hidden="true">
      <svg className="bull-review-market" viewBox="0 0 800 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="br-gold" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#a77b24"/><stop offset=".5" stopColor="#fff2c4"/><stop offset="1" stopColor="#D4AF37"/></linearGradient>
          <linearGradient id="br-bars" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#a8d9b1" stopOpacity="0"/><stop offset=".55" stopColor="#b8e3bd" stopOpacity=".25"/><stop offset="1" stopColor="#d9efca" stopOpacity=".88"/></linearGradient>
          <linearGradient id="br-bars-gold" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#e8d9aa" stopOpacity="0"/><stop offset=".6" stopColor="#e8d9aa" stopOpacity=".35"/><stop offset="1" stopColor="#fff0bd" stopOpacity=".85"/></linearGradient>
          <linearGradient id="br-candle" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#d0f2cd"/><stop offset="1" stopColor="#63a889" stopOpacity=".55"/></linearGradient>
          <linearGradient id="br-chart-line" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#d5b55e" stopOpacity="0"/><stop offset=".35" stopColor="#f1d482"/><stop offset=".68" stopColor="#fff8dd"/><stop offset="1" stopColor="#fffbe6"/></linearGradient>
          <filter id="br-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
        </defs>
        {[[167,35,1],[194,53,1],[222,76,1],[250,100,0],[278,124,0],[306,146,0],[334,122,0],[362,139,0],[390,118,0],[418,150,0],[446,125,0],[474,170,0],[502,156,0],[530,137,0],[558,152,0],[586,175,0],[614,195,0],[642,218,0],[670,246,0],[698,279,0],[726,310,0]].map(([x,h,gold],i)=><rect key={'volume'+i} x={x} y={574-h} width="18" height={h} fill={gold?'url(#br-bars-gold)':'url(#br-bars)'} opacity={Math.min(.92,.35+i*.031)}/>)}
        {candles.map(([x,y,h,gold],i)=><g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(.96,.45+i*.025)}><path d={`M0 ${-9-(i%4)*4}V${h+9+(i%3)*4}`} stroke={gold?'#f7dfab':'#c5e7ce'} strokeWidth="1"/><rect x="-6.5" y="0" width="13" height={h} fill={gold?'url(#br-gold)':'url(#br-candle)'}/></g>)}
        <path d="M170 414 C212 370 260 293 306 274 C337 263 360 278 397 249 C429 224 458 175 494 181 C536 187 550 204 591 176 C630 151 666 92 723 40" stroke="#f8d66e" strokeWidth="4.5" fill="none" filter="url(#br-glow)" opacity=".85"/>
        <path d="M170 414 C212 370 260 293 306 274 C337 263 360 278 397 249 C429 224 458 175 494 181 C536 187 550 204 591 176 C630 151 666 92 723 40" stroke="url(#br-chart-line)" strokeWidth="1.55" fill="none"/>
        <path className="br-shine br-chart-shine" d="M170 414 C212 370 260 293 306 274 C337 263 360 278 397 249 C429 224 458 175 494 181 C536 187 550 204 591 176 C630 151 666 92 723 40" pathLength="100" stroke="#ffdf81" strokeWidth="5" strokeLinecap="round" strokeDasharray="5 95" fill="none" filter="url(#br-glow)"/>
        <path className="br-shine br-chart-shine" d="M170 414 C212 370 260 293 306 274 C337 263 360 278 397 249 C429 224 458 175 494 181 C536 187 550 204 591 176 C630 151 666 92 723 40" pathLength="100" stroke="#fff9da" strokeWidth="1.9" strokeLinecap="round" strokeDasharray="5 95" fill="none"/>
        <path className="br-shine br-arrow-shine" d="M711 38 L735 23 L730 49 Z" fill="#ffd76c" filter="url(#br-glow)"/>
        <path d="M711 38 L735 23 L730 49 Z" fill="#fffbe5"/>
      </svg>
      <div className="bull-review-rock-extension" />
      <div className={`bull-review-art${motionReady?' has-motion':''}`}>
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/home-hero/bull-blue-screen-poster.webp"/>
          <img src="/assets/home-hero/bull-blue-screen-poster.webp" onError={e=>{if(!e.currentTarget.src.endsWith('bull-review4-poster.svg'))e.currentTarget.src='/assets/home-hero/bull-review4-poster.svg';}} alt="" fetchPriority="high"/>
        </picture>
        {animate && <img className={`bull-review-motion${motionReady?' is-ready':''}`} src="/assets/home-hero/bull-blue-screen-cutout.webp" onLoad={()=>setMotionReady(true)} alt="" />}
      </div>
      <div className="bull-review-ground-haze" />
      <svg className="bull-review-stage-trim" viewBox="0 0 800 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="br-trim" x1="0" y1="1" x2=".72" y2="0"><stop stopColor="#f8efdc"/><stop offset=".38" stopColor="#e5c98a"/><stop offset=".74" stopColor="#fff7e3"/><stop offset="1" stopColor="#f1deb0"/></linearGradient>
          <linearGradient id="br-trim-fold" x1="0" y1="1" x2=".7" y2="0"><stop stopColor="#c7a155" stopOpacity=".36"/><stop offset=".48" stopColor="#dfbd74" stopOpacity=".48"/><stop offset=".8" stopColor="#fff8e4" stopOpacity=".32"/><stop offset="1" stopColor="#fff9ed" stopOpacity=".1"/></linearGradient>
          <linearGradient id="br-trim-fade" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="0"><stop offset="0" stopColor="#000"/><stop offset=".37" stopColor="#000"/><stop offset=".58" stopColor="#777"/><stop offset=".78" stopColor="#fff"/><stop offset="1" stopColor="#fff"/></linearGradient>
          <mask id="br-trim-fade-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="600"><rect width="800" height="600" fill="url(#br-trim-fade)"/></mask>
          <pattern id="br-trim-lines" width="2.1" height="2.1" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M0 0H2.1" stroke="#b69a61" strokeWidth=".35" strokeOpacity=".19"/></pattern>
          <filter id="br-trim-halo" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
        </defs>
        <g mask="url(#br-trim-fade-mask)">
          <path d="M-1 600 C94 409 205 153 383 0 H464 C241 136 123 421 20 600Z" fill="url(#br-trim)"/>
          <path d="M8 600 C114 388 226 151 433 0 H464 C241 136 123 421 20 600Z" fill="url(#br-trim-fold)"/>
          <path d="M-1 600 C94 409 205 153 383 0 H464 C241 136 123 421 20 600Z" fill="url(#br-trim-lines)"/>
          <path d="M20 600 C123 421 241 136 464 0" stroke="#fff5d8" strokeWidth="1.15" fill="none"/>
          <path className="br-shine br-trim-shine" d="M20 600 C123 421 241 136 464 0" pathLength="100" stroke="#ffe2a0" strokeWidth="7" strokeLinecap="round" strokeDasharray="8 92" fill="none" filter="url(#br-trim-halo)"/>
          <path className="br-shine br-trim-shine" d="M20 600 C123 421 241 136 464 0" pathLength="100" stroke="#fff8db" strokeWidth="1.65" strokeLinecap="round" strokeDasharray="8 92" fill="none"/>
        </g>
      </svg>
    </div>
    <div className="bull-review-copy" dangerouslySetInnerHTML={{ __html: homeHeroCopyMarkup }} />
    <svg className="bull-review-ribbon" viewBox="0 0 1600 280" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="br-ivory-wave" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#ead7a5"/><stop offset=".24" stopColor="#f0e2c5"/><stop offset=".62" stopColor="#f7efdf"/><stop offset="1" stopColor="#faf8f3"/></linearGradient>
        <linearGradient id="br-left-fade" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#fff" stopOpacity="1"/><stop offset=".58" stopColor="#fff" stopOpacity=".85"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <linearGradient id="br-gold-wave" x1="0" y1="1" x2="0.75" y2="0"><stop stopColor="#a77b29"/><stop offset=".24" stopColor="#d4b56c"/><stop offset=".5" stopColor="#f6e4b1"/><stop offset=".68" stopColor="#ba913c"/><stop offset=".84" stopColor="#fff0bd"/><stop offset="1" stopColor="#d7b66d"/></linearGradient>
        <linearGradient id="br-green-wave" x1="0" y1="0" x2="1" y2=".4"><stop stopColor="#226b4b"/><stop offset=".58" stopColor="#1b5e45"/><stop offset="1" stopColor="#0e3c31"/></linearGradient>
        <linearGradient id="br-filament" x1="0" x2="1"><stop stopColor="#f9eac7" stopOpacity=".06"/><stop offset=".55" stopColor="#e5c674" stopOpacity=".65"/><stop offset="1" stopColor="#fff0be"/></linearGradient>
        <radialGradient id="br-flare"><stop stopColor="#fffbe8" stopOpacity=".95"/><stop offset=".25" stopColor="#fff1b8" stopOpacity=".58"/><stop offset="1" stopColor="#f8cf69" stopOpacity="0"/></radialGradient>
        <pattern id="br-ribbon-grain" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><path d="M0 0H2.5" stroke="#fff" strokeOpacity=".20" strokeWidth=".5"/></pattern>
        <clipPath id="br-gold-wave-clip"><path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 73 C1443 117 1358 174 1200 231 C1056 282 920 207 822 280Z"/></clipPath>
      </defs>
      {/* Ivory wave continues into the left foreground; emerald is introduced only from the gold crossing. */}
      <path d="M0 62 C155 204 334 278 548 245 C745 215 848 189 1020 205 C1224 222 1426 125 1600 0 L1600 280 H0Z" fill="#faf8f3"/>
      <path d="M0 62 C155 204 334 278 548 245 C745 215 848 189 1020 205 C1224 222 1426 125 1600 0 L1600 42 C1429 160 1247 249 1018 225 C835 208 761 231 570 275 C354 313 150 300 0 144Z" fill="url(#br-ivory-wave)"/>
      <path d="M0 62 C155 204 334 278 548 245 C745 215 848 189 1020 205 C1224 222 1426 125 1600 0 L1600 42 C1429 160 1247 249 1018 225 C835 208 761 231 570 275 C354 313 150 300 0 144Z" fill="url(#br-ribbon-grain)" opacity=".65"/>
      <path d="M0 62 C155 204 334 278 548 245 C745 215 848 189 1020 205 C810 197 690 259 590 280 H0Z" fill="url(#br-ivory-wave)"/>
      {Array.from({length:8},(_,i)=><path key={'left-thread'+i} d={`M0 ${65+i*3} C155 ${207+i*3} 334 ${278+i*2} 548 ${245+i*2} C670 ${225+i*2} 735 ${211+i*2} 790 ${204+i*2}`} stroke="#d9bf84" strokeWidth=".55" opacity={.17-i*.012} fill="none"/>)}
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 280Z" fill="url(#br-green-wave)"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 73 C1443 117 1358 174 1200 231 C1056 282 920 207 822 280Z" fill="url(#br-gold-wave)"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0 L1600 73 C1443 117 1358 174 1200 231 C1056 282 920 207 822 280Z" fill="url(#br-ribbon-grain)"/>
      <path d="M655 280 C838 170 951 205 1118 201 C1310 197 1461 73 1600 0" stroke="#fff8dc" strokeWidth="2.3" fill="none"/>
      {Array.from({length:5},(_,j)=><path key={j} d={`M${595+j*10} 280 C810 ${176+j*3} 953 ${207+j*3} 1118 ${201+j*2} C1310 ${197+j*2} 1461 ${73+j*3} 1600 ${j*5}`} stroke="url(#br-filament)" strokeWidth=".65" fill="none" opacity=".7"/>)}
      <path d="M1018 280 C1218 244 1430 143 1600 78" stroke="#d3bc75" strokeWidth=".8" opacity=".5" fill="none"/>
      <g clipPath="url(#br-gold-wave-clip)">
        <ellipse className="br-shine br-ribbon-glint" cx="868" cy="215" rx="100" ry="30" fill="url(#br-flare)"/>
        <ellipse className="br-shine br-ribbon-glint br-ribbon-glint-second" cx="1390" cy="139" rx="108" ry="30" fill="url(#br-flare)" transform="rotate(-27 1390 139)"/>
      </g>
    </svg>
  </section>;
}
