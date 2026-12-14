'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import AcademyMap from './AcademyMap';
import SiteHeader from './SiteHeader';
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

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const update = () => setShowLanyard(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  if (!showLanyard) return null;

  return <aside className="contact-lanyard-stage" aria-label="Smisha Academy student ID card">
    <Lanyard frontImage="/assets/contact/smisha-student-id-front-review5.svg" backImage="/assets/contact/smisha-student-id-back-review5.svg" strapImage="/assets/contact/smisha-lanyard-strap-review5.svg" imageFit="cover" cardColor="#FFFFFF" orientation="portrait" finish="glossy" cornerRadius={0.42} size={0.51} anchor="contact" strapLength={0.4} strapColor="#185857" strapWidth={0.72} metal="gold" gravity={2.15} damping={0.66} elasticity={0.3} breeze={0.24} maxPixelRatio={1.25} maxFrameRate={45} interactive intro />
  </aside>;
}

function ContactEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState('');
  async function submit(event){event.preventDefault();setSaving(true);setError('');const d=new FormData(event.currentTarget);try{await sendLead({category:'Contact',form:'Contact page enquiry',name:String(d.get('name')||''),phone:String(d.get('phone')||''),email:String(d.get('email')||''),interest:String(d.get('interest')||''),message:String(d.get('message')||''),consent:d.get('consent')==='yes'});setSubmitted(true)}catch(err){setError(err.message)}finally{setSaving(false)}}

  if (submitted) return <div className="contact-enquiry-success" role="status"><i className="fa-solid fa-circle-check" aria-hidden="true" /><p className="section-label">ENQUIRY RECEIVED</p><h2>Thank you for reaching out.</h2><p>Our Smisha team will connect with you shortly to help you choose your next learning step.</p><button type="button" onClick={() => setSubmitted(false)}>Send another enquiry <i className="fa-solid fa-arrow-right" aria-hidden="true" /></button></div>;

  return <form className="contact-enquiry-form" onSubmit={submit}>
    <div className="contact-form-heading"><div><p className="section-label">START YOUR ENQUIRY</p><h2>Let&apos;s plan your<br /><strong>next market move.</strong></h2></div></div>
    <div className="contact-form-fields">
      <label>Full name<input required name="name" autoComplete="name" placeholder="Enter your name" /></label>
      <label>Phone number<input required name="phone" autoComplete="tel" inputMode="tel" placeholder="Enter your phone number" /></label>
      <label className="contact-form-wide">Email address<input required type="email" name="email" autoComplete="email" placeholder="Enter your email address" /></label>
      <label className="contact-form-wide">What would you like to learn?<input required name="interest" placeholder="e.g. Smart investing, technical analysis, or a workshop" /></label>
      <label className="contact-form-wide">How can we help?<textarea required name="message" rows="4" placeholder="Tell us what you would like to learn" /></label>
    </div>
    <label className="contact-form-wide"><input type="checkbox" name="consent" value="yes" required /> I agree to be contacted by Smisha about my enquiry.</label>
    {error&&<p role="alert" style={{color:'#EF4444'}}>{error}</p>}
    <button type="submit" disabled={saving} className="contact-form-submit btn btn-primary"><span className="btn-txt">{saving?'Sending…':'Send enquiry'}</span><kbd className="btn-kbd" aria-hidden="true"><i className="fa-solid fa-arrow-right" /></kbd></button>
    <p className="contact-form-note">No dropdowns, no pressure—just tell us how we can help.</p>
  </form>;
}

export default function ContactPage() {
  const locationSectionRef = useRef(null);

  useEffect(() => {
    const section = locationSectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const map = section.querySelector('.academy-map');
    const card = section.querySelector('.home-map-overlay');
    const actions = section.querySelectorAll('.home-map-actions a');
    if (!map || !card) return undefined;

    let timeline;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const compactMotion = window.matchMedia('(max-width: 640px)').matches;
      timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(map, { autoAlpha: 0, scale: compactMotion ? 1.018 : 1.035 }, { autoAlpha: 1, duration: compactMotion ? .65 : .85, scale: 1 })
        .fromTo(card, { autoAlpha: 0 }, { autoAlpha: 1, duration: .58 }, '-=.38')
        .fromTo(actions, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, duration: .38, stagger: .09, y: 0 }, '-=.2');
    }, { rootMargin: '120px 0px', threshold: .14 });

    observer.observe(section);
    return () => {
      observer.disconnect();
      timeline?.kill();
    };
  }, []);

  return <main className="course-shell contact-page-shell contact-review-shell">
    <SiteHeader active="Contact" demoHref="#contact-details" referenceHome />
    <section className="contact-reference-hero" aria-labelledby="contact-page-title">
      <div className="contact-reference-copy">
        <p className="contact-reference-kicker">YOUR SMISHA JOURNEY</p>
        <h1 id="contact-page-title">Become a Smisha<em>Academy student.</em></h1>
        <p>Start with a conversation. Our team will help you choose a practical path through courses, workshops, and market education.</p>
        <a className="course-primary-button" href="#contact-details"><i className="fa-regular fa-envelope" aria-hidden="true" /> Get in touch <i className="fa-solid fa-arrow-down" aria-hidden="true" /></a>
      </div>
      <div className="contact-reference-art">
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
        <DesktopContactLanyard />
        <p className="contact-reference-caption">YOUR NEXT CHAPTER STARTS HERE</p>
      </div>
    </section>
    <section className="contact-page-content" id="contact-details" aria-labelledby="contact-details-title">
      <ContactBackgroundSlideshow />
      <ContactEnquiryForm />
      <aside className="contact-review-qr" aria-labelledby="contact-review-qr-title">
        <div className="contact-review-qr-copy">
          <p className="section-label">SHARE YOUR EXPERIENCE</p>
          <h2 id="contact-review-qr-title">Loved learning with<br /><strong>Smisha Academy?</strong></h2>
          <p>Your feedback helps future learners find practical, confidence-building market education.</p>
          <span><i className="fa-solid fa-camera" aria-hidden="true" /> Scan with your phone camera to leave a Google review.</span>
        </div>
        <figure className="contact-review-qr-image">
          <img src="/assets/contact/google-review-qr.jpeg" alt="Google review QR code for Smisha Share Market Institute" loading="lazy" decoding="async" />
        </figure>
      </aside>
      <div className="contact-page-details contact-page-details--after-form">
        <div className="contact-details-copy"><p className="section-label">CONNECT WITH US</p><h2 id="contact-details-title">We are here to<br /><strong>help you begin.</strong></h2><p>Share a few details and we will help you find an education path that matches where you are now.</p></div>
        <div className="contact-details-list"><a href="mailto:support@smishasharemarket.com"><i className="fa-regular fa-envelope" aria-hidden="true" /><span><small>EMAIL US</small>support@smishasharemarket.com</span></a><a href="tel:+917420001687"><i className="fa-solid fa-phone" aria-hidden="true" /><span><small>CALL US</small>+91 7420001687</span></a><a href="tel:+917420040030"><i className="fa-solid fa-phone" aria-hidden="true" /><span><small>CALL US</small>+91 7420040030</span></a></div>
        <div className="contact-location-note"><i className="fa-solid fa-location-dot" aria-hidden="true" /><span><b>Visit our Pune academy</b><small>Meet the team and explore how practical market learning works.</small></span></div>
      </div>
    </section>
    <section ref={locationSectionRef} className="home-location-section contact-location-map-section" aria-labelledby="contact-map-title">
      <div className="home-map-frame"><AcademyMap /><div className="home-map-overlay"><p className="section-kicker">VISIT SMISHA IN PUNE</p><h2 id="contact-map-title"><strong>Learn where market</strong><span>confidence is built.</span></h2><p>Visit the academy, meet the team, and explore practical stock market learning built for real progress.</p><div className="home-map-actions"><a className="home-map-primary" href="https://www.google.com/maps/dir/?api=1&destination=18.5564578%2C73.955024" target="_blank" rel="noopener noreferrer" aria-label="Plan your visit with Google Maps directions">Plan Your Visit <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a><a className="home-map-satellite" href="https://www.google.com/maps/@?api=1&map_action=map&center=18.5564578%2C73.955024&zoom=18&basemap=satellite" target="_blank" rel="noopener noreferrer" aria-label="Explore Smisha Academy in satellite view on Google Maps"><i className="fa-solid fa-satellite-dish" aria-hidden="true" />Explore Satellite View</a></div></div></div>
    </section>
    <SiteFooter />
  </main>;
}
