'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [
  ['Homepage', '/'], ['About Us', '/about'], ['Courses', '/courses'],
  ['Workshops', '/workshops'], // Library is temporarily hidden; restore this link when ready.
  ['Calculators', '/calculators'], ['Contact', '/contact'],
];

export default function SiteHeader({ active = '' }) {
  const [open, setOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('.smisha-global-footer');
    if (!footer || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { rootMargin: '0px 0px 120px 0px' });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return <>
    <header className="global-navbar">
      <span className="page-hero-sunlight navbar-sunlight" aria-hidden="true"><span /></span>
      <svg className="global-navbar-corner" viewBox="0 0 220 150" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="global-nav-gold"><stop stopColor="#fff3ce"/><stop offset=".5" stopColor="#c49b42"/><stop offset="1" stopColor="#fff6dd"/></linearGradient></defs>
        <path d="M0 0H220Q90 35 0 150Z" fill="#154c37"/>
        <path d="M0 76Q92 12 220 0Q100 28 0 150Z" fill="url(#global-nav-gold)"/>
        <path d="M0 76Q92 12 220 0" fill="none" stroke="#fff0c9" strokeWidth="2"/>
      </svg>
      <Link className="global-navbar-brand" href="/" prefetch={false} aria-label="Smisha Share Market Classes home">
        <span className="global-navbar-bull" aria-hidden="true"><img src="/assets/smisha-navbar-original-bull.webp" alt="" /></span>
        <span className="global-navbar-wordmark" aria-hidden="true"><img src="/assets/smisha-navbar-original-wordmark.webp" alt="" /></span>
      </Link>
      <button className={`global-navbar-toggle${open ? ' is-open' : ''}`} type="button" onClick={() => setOpen(value => !value)} aria-controls="global-site-navigation" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}><span/><span/></button>
      <nav id="global-site-navigation" className={`global-navbar-nav${open ? ' is-open' : ''}`} aria-label="Primary navigation" onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); event.currentTarget.previousElementSibling?.focus(); } }}>
        {links.map(([label, href]) => <Link key={href} href={href} prefetch={false} onClick={() => setOpen(false)} aria-current={active === label ? 'page' : undefined}>{label}</Link>)}
      </nav>
    </header>
    <a className={`whatsapp-float${footerVisible ? ' whatsapp-float--above-footer' : ''}`} href="https://wa.me/919595150577" target="_blank" rel="noreferrer" aria-label="Chat with Smisha Share Market on WhatsApp" data-tooltip="Chat on WhatsApp"><i className="fa-brands fa-whatsapp" aria-hidden="true" /></a>
  </>;
}
