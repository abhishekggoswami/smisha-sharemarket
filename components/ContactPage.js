'use client';

import { useEffect, useRef, useState } from 'react';
import HomeLocation from './HomeLocation';
import SiteHeader from './SiteHeader';
import HeroAccent from './HeroAccent';
import { SiteFooter } from './SharedSiteSections';
import './ContactReview.css';
import {sendLead} from './LeadCapture';
import Lanyard from './Lanyard';

function ContactBackgroundSlideshow() {
  const slideshowRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const slideshow = slideshowRef.current;
    if (!slideshow || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { rootMargin: '160px 0px' });
    observer.observe(slideshow);
    let scrolling = false;
    let resumeTimer;
    const pauseWhileScrolling = () => {
      if (!scrolling) {
        scrolling = true;
        setIsScrolling(true);
      }
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        scrolling = false;
        setIsScrolling(false);
      }, 120);
    };
    window.addEventListener('scroll', pauseWhileScrolling, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', pauseWhileScrolling);
      window.clearTimeout(resumeTimer);
    };
  }, []);

  return <div ref={slideshowRef} className={`contact-form-slideshow${isVisible ? ' is-active' : ''}${isScrolling ? ' is-scrolling' : ''}`} aria-hidden="true"><span /><span /></div>;
}

/* The pass is deliberately a desktop-only interaction.  Mounting the WebGL
   scene only after the desktop media query matches keeps phone heroes clear
   and avoids spending GPU time on an element that is not shown there. */
function DesktopContactLanyard() {
  const [showLanyard, setShowLanyard] = useState(false);
  const [lanyardReady, setLanyardReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setShowLanyard(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return <aside className="contact-lanyard-stage" aria-label="Smisha Academy student ID card">
    {!lanyardReady && <div className="contact-lanyard-placeholder" aria-hidden="true"><span /><img src="/assets/contact/smisha-student-id-front-current.svg" alt="" /></div>}
    {showLanyard && <Lanyard frontImage="/assets/contact/smisha-student-id-front-current.svg" backImage="/assets/contact/smisha-student-id-back-current.svg" strapImage="/assets/contact/smisha-lanyard-strap-review5.svg" imageFit="cover" cardColor="#FFFFFF" orientation="portrait" finish="glossy" cornerRadius={0.42} size={0.43} anchor="contact" strapLength={0.4} strapColor="#185857" strapWidth={0.72} metal="gold" gravity={2.15} damping={0.66} elasticity={0.3} breeze={0.24} maxPixelRatio={1.25} maxFrameRate={45} interactive intro={false} onReady={() => setLanyardReady(true)} />}
  </aside>;
}

function ContactEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState('');
  async function submit(event){event.preventDefault();setSaving(true);setError('');const d=new FormData(event.currentTarget);try{await sendLead({category:'Contact',form:'Contact page enquiry',name:String(d.get('name')||''),phone:String(d.get('phone')||''),email:String(d.get('email')||''),interest:String(d.get('interest')||''),message:String(d.get('message')||''),consent:d.get('consent')==='yes'});setSubmitted(true)}catch(err){setError(err.message)}finally{setSaving(false)}}

  if (submitted) return <div className="contact-enquiry-success" role="status"><i className="fa-solid fa-circle-check" aria-hidden="true" /><p className="section-label">ENQUIRY RECEIVED</p><h2>Thank you for reaching out.</h2><p>Our Smisha team will connect with you shortly to help you choose your next learning step.</p><button type="button" onClick={() => setSubmitted(false)}>Send another enquiry <i className="fa-solid fa-arrow-right" aria-hidden="true" /></button></div>;

  return <form className="contact-enquiry-form" onSubmit={submit}>
    <div className="contact-form-fields">
      <label><span className="contact-field-label">Full name</span><input required name="name" autoComplete="name" placeholder="Full name" /></label>
      <label><span className="contact-field-label">Phone number</span><input required name="phone" autoComplete="tel" inputMode="tel" placeholder="Phone number" /></label>
      <label className="contact-form-wide"><span className="contact-field-label">Email address</span><input required type="email" name="email" autoComplete="email" placeholder="Email address" /></label>
      <label className="contact-form-wide"><span className="contact-field-label">What would you like to learn?</span><input required name="interest" placeholder="What would you like to learn?" /></label>
      <label className="contact-form-wide"><span className="contact-field-label">How can we help?</span><textarea required name="message" rows="4" placeholder="How can we help?" /></label>
    </div>
    <label className="contact-form-wide"><input type="checkbox" name="consent" value="yes" required /> I agree to be contacted by Smisha about my enquiry.</label>
    {error&&<p role="alert" style={{color:'#EF4444'}}>{error}</p>}
    <button type="submit" disabled={saving} className="contact-form-submit">{saving?'Sending…':'Send enquiry'} <span aria-hidden="true">↗</span></button>
    <p className="contact-form-note">No dropdowns, no pressure—just tell us how we can help.</p>
  </form>;
}

export default function ContactPage() {
  return <main className="course-shell contact-page-shell contact-review-shell">
    <SiteHeader active="Contact" demoHref="#contact-details" referenceHome />
    <section className="contact-reference-hero" aria-labelledby="contact-page-title">
        <HeroAccent />
      <div className="contact-reference-copy">
        <p className="contact-reference-kicker">YOUR SMISHA JOURNEY</p>
        <h1 id="contact-page-title">Become a Smisha<em>Academy student.</em></h1>
        <p>Start with a conversation. Our team will help you choose a practical path through courses, workshops, and market education.</p>
        <a className="course-primary-button" href="#contact-details"><i className="fa-regular fa-envelope" aria-hidden="true" /> Get in touch <i className="fa-solid fa-arrow-down" aria-hidden="true" /></a>
      </div>
      <div className="contact-reference-art">
        <div className="contact-hero-marquee" aria-hidden="true">
          {[0,1,2].map(row => <div className={`contact-hero-marquee-row contact-hero-marquee-row--${row}`} key={row}><div className="contact-hero-marquee-track"><span>CONTACT US · CONTACT US · CONTACT US · </span><span>CONTACT US · CONTACT US · CONTACT US · </span></div></div>)}
        </div>
        <svg className="contact-reference-ribbon" viewBox="0 0 900 500" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="contact-ribbon-gold" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#b68a35"/><stop offset=".32" stopColor="#f4db9c"/><stop offset=".56" stopColor="#fff4d5"/><stop offset=".8" stopColor="#c59a42"/><stop offset="1" stopColor="#f5dfab"/>
              </linearGradient>
            </defs>
            <path d="M0 0H585C340 0 300 500 0 500Z" fill="url(#contact-ribbon-gold)"/>
            <path d="M0 0H530C295 0 265 500 0 500Z" fill="#faf8f3"/>
            <path d="M530 0C295 0 265 500 0 500" fill="none" stroke="#fff2d2" strokeWidth="2"/>
          </svg>
        <p className="contact-reference-caption">YOUR NEXT CHAPTER STARTS HERE</p>
      </div>
      <DesktopContactLanyard />
    </section>
    <section className="contact-page-content" id="contact-details" aria-label="Contact enquiry and reviews">
      <header className="contact-enquiry-heading"><p className="section-label">START YOUR ENQUIRY</p><h2>Let&apos;s plan your <em>next market move.</em></h2><p className="contact-enquiry-subtitle">Tell us what you&apos;d like to learn, and our team will help you find the right next step.</p></header>
      <ContactEnquiryForm />
      <aside className="contact-review-qr" aria-labelledby="contact-review-qr-title">
        <div className="contact-review-qr-copy">
          <p className="section-label">SHARE YOUR EXPERIENCE</p>
          <h2 id="contact-review-qr-title">Loved learning with <em>Smisha Academy?</em></h2>
          <p>Your feedback helps future learners find practical, confidence-building market education.</p>
          <span><i className="fa-solid fa-camera" aria-hidden="true" /> Scan with your phone camera to leave a Google review.</span>
        </div>
        <figure className="contact-review-qr-image">
          <img src="/assets/contact/google-review-qr.jpeg" alt="Google review QR code for Smisha Share Market Institute" loading="lazy" decoding="async" />
        </figure>
      </aside>
    </section>
    <section className="contact-page-details contact-page-details--after-form" aria-labelledby="contact-details-title">
        <div className="contact-details-copy"><p className="section-label">CONNECT WITH US</p><h2 id="contact-details-title">We are here to <em>help you begin.</em></h2><p>Share a few details and we will help you find an education path that matches where you are now.</p></div>
        <div className="contact-details-list">
          <div className="contact-details-column">
            <a href="mailto:support@smishasharemarket.com"><i className="fa-regular fa-envelope" aria-hidden="true" /><span><small>EMAIL US</small>support@smishasharemarket.com</span></a>
            <div className="contact-location-note"><i className="fa-solid fa-location-dot" aria-hidden="true" /><span><b>Visit our Pune academy</b><small>Meet the team and explore how practical market learning works.</small></span></div>
          </div>
          <div className="contact-details-column">
            <a href="tel:+917420001687"><i className="fa-solid fa-phone" aria-hidden="true" /><span><small>CALL US</small>+91 7420001687</span></a>
            <a href="tel:+917420040030"><i className="fa-solid fa-phone" aria-hidden="true" /><span><small>CALL US</small>+91 7420040030</span></a>
          </div>
        </div>
    </section>
    <HomeLocation />
    <SiteFooter />
  </main>;
}
