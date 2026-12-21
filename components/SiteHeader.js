'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  ['Homepage', '/', 'Home', 'main landing'],
  ['About Us', '/about', 'About', 'team academy story'],
  ['Courses', '/courses', 'Courses', 'products training program class classes stock market learning'],
  ['Workshops', '/workshops', 'Workshops', 'events webinar session'],
  ['Calculators', '/calculators', 'Calculators', 'tools sip returns'],
  ['Contact', '/contact', 'Contact', 'enquiry phone book appointment demo consultation'],
];
const socials = [
  ['Instagram', 'instagram', 'https://www.instagram.com/smisha_share_market?stkn=c2ltZjM4NHI0NWtl'],
  ['LinkedIn', 'linkedin', 'https://www.linkedin.com/company/smishasharemarket/'],
  ['YouTube', 'youtube', 'https://youtube.com/@smishasharemarket?si=qjirOFVlyB8LjEW_'],
];
const whatsApp = 'https://wa.me/919595150577';

function NavIcon({ kind }) {
  const paths = {
    menu: <path d="M3 6.5h14M3 13.5h14"/>,
    close: <path d="m5 5 10 10M15 5 5 15"/>,
    calendar: <><rect x="4" y="5" width="12" height="12" rx="2"/><path d="M4 9h12M7 3.5v3m6-3v3"/></>,
    search: <><circle cx="8.5" cy="8.5" r="4.5"/><path d="m12 12 4.5 4.5"/></>,
    instagram: <><rect x="3.5" y="3.5" width="13" height="13" rx="4"/><circle cx="10" cy="10" r="3"/><path d="M14 6h.01"/></>,
    linkedin: <><path d="M4.5 8v7.5m4-7.5v7.5m0-4.2a3.5 3.5 0 0 1 7 0v4.2"/><circle cx="4.5" cy="4.5" r=".55" fill="currentColor"/></>,
    youtube: <><rect x="2.5" y="5" width="15" height="10" rx="3"/><path d="m8 7.6 4 2.4-4 2.4Z" fill="currentColor" stroke="none"/></>,
  };
  return <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[kind]}</svg>;
}

function Brand({ onClick }) {
  return <Link className="global-navbar-brand" href="/" prefetch={false} aria-label="Smisha Share Market Classes home" onClick={onClick}>
    <span className="global-navbar-bull" aria-hidden="true"><img src="/assets/smisha-navbar-original-bull.webp" srcSet="/assets/smisha-navbar-original-bull.webp 776w, /assets/smisha-navbar-hd-bull.webp 2048w" sizes="(max-width: 900px) 70px, 85px" alt="" /></span>
    <span className="global-navbar-wordmark" aria-hidden="true"><img src="/assets/smisha-navbar-original-wordmark.webp" srcSet="/assets/smisha-navbar-original-wordmark.webp 1130w, /assets/smisha-navbar-hd-wordmark.webp 2048w" sizes="(max-width: 900px) 94px, 122px" alt="" /></span>
  </Link>;
}

export default function SiteHeader({ active = '' }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [footerVisible, setFooterVisible] = useState(false);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const router = useRouter();
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const shown = links.filter(([label,, mobileLabel, keywords]) => terms.every(term => (label + ' ' + mobileLabel + ' ' + keywords).toLowerCase().includes(term)));

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
    closeRef.current?.focus({ preventScroll: true });
  }

  function closeMenu(restoreFocus = true) {
    if (dialogRef.current?.open) dialogRef.current.close();
    setOpen(false);
    setQuery('');
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)');
    const onChange = event => {
      if (!event.matches || !dialogRef.current?.open) return;
      dialogRef.current.close();
      setOpen(false);
      setQuery('');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const footer = document.querySelector('.smisha-global-footer');
    if (!footer || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { rootMargin: '0px 0px 120px 0px' });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  function submitSearch(event) {
    event.preventDefault();
    if (!terms.length || !shown.length) return;
    const destination = shown[0][1];
    closeMenu(false);
    router.push(destination);
  }

  return <>
    <header className="global-navbar">
      <span className="page-hero-sunlight navbar-sunlight" aria-hidden="true"><span /></span>
      <svg className="global-navbar-corner" viewBox="0 0 220 150" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="global-nav-gold"><stop stopColor="#fff3ce"/><stop offset=".5" stopColor="#c49b42"/><stop offset="1" stopColor="#fff6dd"/></linearGradient></defs>
        <path d="M0 0H220Q90 35 0 150Z" fill="#154c37"/>
        <path d="M0 76Q92 12 220 0Q100 28 0 150Z" fill="url(#global-nav-gold)"/>
        <path d="M0 76Q92 12 220 0" fill="none" stroke="#fff0c9" strokeWidth="2"/>
      </svg>
      <Brand />
      <button className="global-navbar-toggle" type="button" ref={triggerRef} onClick={openMenu} aria-controls="mobile-site-menu" aria-label="Open menu" aria-expanded={open}><NavIcon kind="menu" /></button>
      <Link className="smisha-mobile-nav-book" href="/contact" prefetch={false} aria-label="Book a free consultation"><NavIcon kind="calendar" /></Link>
      <nav id="global-site-navigation" className="global-navbar-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => <Link key={href} href={href} prefetch={false} aria-current={active === label ? 'page' : undefined}>{label}</Link>)}
      </nav>
    </header>
    <dialog id="mobile-site-menu" className="smisha-mobile-menu" ref={dialogRef} aria-label="Site menu"
      onCancel={event => { event.preventDefault(); closeMenu(); }}
      onClose={() => { if (!dialogRef.current?.open) { setOpen(false); setQuery(''); } }}>
      <div className="smisha-mobile-menu-head">
        <button type="button" className="smisha-mobile-menu-close" ref={closeRef} onClick={() => closeMenu()} aria-label="Close menu"><NavIcon kind="close" /></button>
        <Brand onClick={() => closeMenu(false)} />
        <Link className="smisha-mobile-nav-book" href="/contact" prefetch={false} aria-label="Book a free consultation" onClick={() => closeMenu(false)}><NavIcon kind="calendar" /></Link>
      </div>
      <div className="smisha-mobile-menu-content">
        <nav className="smisha-mobile-menu-links" aria-label="Mobile navigation">
          {shown.map(([label, href, mobileLabel]) => <Link key={href} href={href} prefetch={false} onClick={() => closeMenu(false)} aria-current={active === label ? 'page' : undefined}>{mobileLabel}</Link>)}
          {shown.length === 0 && <p className="smisha-mobile-menu-empty" role="status">No matching pages. Try “courses” or “contact”.</p>}
        </nav>
        <div className="smisha-mobile-menu-secondary">
          <Link href="/contact" prefetch={false} onClick={() => closeMenu(false)}>Book a free consultation</Link>
          <a href={whatsApp} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
        <div className="smisha-mobile-menu-social" aria-label="Follow Smisha">
          {socials.map(([label, icon, href]) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><NavIcon kind={icon} /></a>)}
        </div>
        <form className="smisha-mobile-menu-search" role="search" onSubmit={submitSearch}>
          <input type="search" aria-label="Find a page" placeholder="Search" value={query} onChange={event => setQuery(event.target.value)} />
          <button type="submit" aria-label="Open first search result" disabled={!terms.length || !shown.length}><NavIcon kind="search" /></button>
        </form>
      </div>
    </dialog>
    <a className={`whatsapp-float${footerVisible ? ' whatsapp-float--above-footer' : ''}`} href={whatsApp} target="_blank" rel="noreferrer" aria-label="Chat with Smisha Share Market on WhatsApp" data-tooltip="Chat on WhatsApp"><i className="fa-brands fa-whatsapp" aria-hidden="true" /></a>
  </>;
}
