'use client';
import SiteHeader from './SiteHeader';
import CourseHeroVisual from './CourseHeroVisual';
import CourseOfferStrip from './CourseOfferStrip';
import CourseMetaIcon from './CourseMetaIcon';
import CourseRegistration from './CourseRegistration';
import CourseFAQ from './CourseFAQ';
import TextPressure from './TextPressure';
import Grainient from './Grainient';

import { useEffect, useId, useRef, useState } from 'react';
import { SiteFooter } from './SharedSiteSections';

const feedbackVideos = [
  { name: 'Yashi', url: 'https://youtube.com/shorts/TjuVVc2im7Q?si=ZienboG0uouFBPBf', portrait: '/assets/testimonials/yashi-feedback-scene-v6.webp', message: 'Hear it in her own words.', theme: 'yashi' },
  { name: 'Anadi', url: 'https://youtube.com/shorts/R-BCmUC2Xn4?si=bsDnNTGyRAn4IEH5', portrait: '/assets/testimonials/anadi-feedback-scene-v6.webp', message: 'Hear it in his own words.', theme: 'anadi' },
  { name: 'Amit', url: 'https://youtube.com/shorts/G7krrQzBoPA?si=W_u_MjEX72NU-xRn', portrait: '/assets/testimonials/amit-feedback-scene-v6.webp', message: 'Hear it in his own words.', theme: 'amit' },
];

export default function CourseDetailPage({ course, boardOutline }) {
  const ID = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const ribbonId = 'course-ribbon-' + ID;
  const panelId = 'course-panel-' + ID;
  const mobileRibbonId = 'course-mobile-ribbon-' + ID;
  const mobilePanelId = 'course-mobile-panel-' + ID;
  const washId = 'course-wash-' + ID;
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [activeMentorIndex, setActiveMentorIndex] = useState(0);
  useEffect(() => { setActiveModuleIndex(0); }, [course.slug]);
  const activeModule = course.modules[activeModuleIndex] ?? course.modules[0];
  const activeModuleGuide = activeModule.guide ?? activeModule.outcome;
  const testimonialTrackRef = useRef(null);
  const outcomes = course.outcomes;
  const scrollTestimonials = (direction) => testimonialTrackRef.current?.scrollBy({ left: direction * testimonialTrackRef.current.clientWidth * .82, behavior: 'smooth' });
  return <main className="course-detail-shell">
    <SiteHeader active="Courses" demoHref="#enquiry" />
    <section className={`course-detail-hero course-detail-hero--${course.slug}`}>
      <div className="course-detail-hero-stage" aria-hidden="true">
        <svg className="course-hero-clips" width="0" height="0" focusable="false"><defs>
          {/* Match the All Courses stage trim, normalized from its 900 x 500 artwork. */}
          <clipPath clipPathUnits="objectBoundingBox" id={ribbonId}><path d="M.761556 0H1V1H.42C.590778 1 .610111 0 .761556 0Z" /></clipPath>
          <clipPath clipPathUnits="objectBoundingBox" id={panelId}><path d="M.797 0H1V1H.42C.613333 1 .639111 0 .797 0Z" /></clipPath>
          <clipPath clipPathUnits="objectBoundingBox" id={mobileRibbonId}><path d="M.223778 0H1V1H0C.111889 1 .124556 0 .223778 0Z" /></clipPath>
          <clipPath clipPathUnits="objectBoundingBox" id={mobilePanelId}><path d="M.247 0H1V1H0C.126667 1 .143556 0 .247 0Z" /></clipPath>
        </defs></svg>
        <svg className="course-hero-bottom-ribbon" viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false"><defs><linearGradient id={washId} x2="0" y2="1"><stop stopColor="#dbc090" stopOpacity=".45" /><stop offset="1" stopColor="#ebe0c9" stopOpacity=".04" /></linearGradient></defs><path d="M0 856Q167 1004 350 980L386 1000H0Z" fill={`url(#${washId})`} /></svg>
        <div className="course-hero-gold-sweep" style={{ '--course-ribbon-clip': `url(#${ribbonId})`, '--course-mobile-ribbon-clip': `url(#${mobileRibbonId})` }} />
        <div className="course-hero-market-panel" style={{ '--course-panel-clip': `url(#${panelId})`, '--course-mobile-panel-clip': `url(#${mobilePanelId})` }}>
          <video className="course-detail-atmosphere" src="/assets/courses/courses-hero-atmosphere.mp4" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
          <div className="course-detail-atmosphere-shade" />
        </div>
      </div>
      <div className="course-detail-hero-content">
        <a className="back-courses" href="/courses"><span className="back-courses-icon"><i className="fa-solid fa-arrow-left" aria-hidden="true" /></span><span>All courses</span></a>
        <h1 className="course-detail-accessible-title">{course.title}</h1>
        <div className="course-detail-summary">
          <p className="course-detail-category">Course overview</p>
          <p className="detail-hero-description">{course.description}</p>
        </div>
        <ul className="detail-hero-meta" aria-label="Course details">
          <li><CourseMetaIcon kind="modules" />{course.modules.length} modules</li>
          <li><CourseMetaIcon kind="classes" />{course.mode || 'Offline classes'}</li>
          <li><CourseMetaIcon kind="level" />{course.level}</li>
        </ul>
        <div className="detail-hero-actions">
          <a className="detail-primary" href="#enquiry"><span>Book a free demo class</span><i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
          <a className="detail-secondary" href={`/course-materials/${course.slug}-course-guide.pdf`} download><i className="fa-solid fa-download" aria-hidden="true" /><span>Download PDF</span></a>
        </div>
      </div>
      <div className="course-detail-hero-art"><CourseHeroVisual slug={course.slug} outline={boardOutline} /></div>
    </section>
    <CourseOfferStrip course={course} />
    <section className="module-experience" id="curriculum" aria-labelledby="module-experience-title"><div className="module-grainient" aria-hidden="true"></div><header><p className="section-label">COURSE CURRICULUM</p><h2 id="module-experience-title">See the complete path.<br /><em>Focus on one step at a time.</em></h2><p>Every module stays visible in one learning map. Choose any step to see its practical outcome and the topics it covers—without opening a long stack of accordions.</p></header><div className="curriculum-map" aria-label={`${course.title} curriculum`}><nav className="curriculum-navigator" aria-label="Select a course module"><div className="curriculum-navigator-heading"><span>LEARNING MAP</span><b>{course.modules.length} modules</b></div><div className="curriculum-module-grid">{course.modules.map((item, index) => <button className={index === activeModuleIndex ? 'is-active' : ''} type="button" key={item.title} onClick={() => setActiveModuleIndex(index)} aria-pressed={index === activeModuleIndex}><b>{String(index + 1).padStart(2, '0')}</b><span>{item.title}</span><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></button>)}</div></nav><article className="curriculum-focus" data-module={String(activeModuleIndex + 1).padStart(2, '0')} key={activeModule.title} aria-live="polite"><div className="curriculum-focus-top"><span><i className="fa-solid fa-compass" aria-hidden="true" /> Current module <b>{String(activeModuleIndex + 1).padStart(2, '0')} / {course.modules.length}</b></span><small><i className="fa-regular fa-clock" /> {activeModule.duration} <b>·</b> {activeModule.topics.length} topics</small></div><div className="curriculum-focus-heading"><p>Your next building block</p><h3>{activeModule.title}</h3></div><div className="curriculum-focus-intro"><b>Why this matters</b><p>{activeModuleGuide}</p></div><div className="curriculum-focus-outcome"><div className="curriculum-outcome-mark" aria-hidden="true"><svg className="outcome-animated-icon" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17" fill="#d4af37" fillOpacity=".23"/><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><path className="outcome-icon-check" d="M18 24l4 4 8-9"/></svg></div><div><b>By the end, you can</b><p>{activeModule.outcome}</p></div></div><div className="curriculum-focus-topics"><div className="curriculum-topics-heading"><p>WHAT YOU’LL WORK THROUGH</p><span>{activeModule.topics.length} concepts</span></div><ul>{activeModule.topics.map((topic) => <li key={topic}><i className="fa-solid fa-check" aria-hidden="true" />{topic}</li>)}</ul></div></article></div></section>
    <section className="course-testimonials"><div className="feedback-marquee" aria-hidden="true">{[0,1,2].map(row => <div className={`feedback-marquee-row feedback-marquee-row--${row}`} key={row}><div className="feedback-marquee-track"><span>feedback&nbsp; feedback&nbsp; feedback&nbsp; feedback&nbsp;</span><span>feedback&nbsp; feedback&nbsp; feedback&nbsp; feedback&nbsp;</span></div></div>)}</div><div className="testimonial-heading"><div><p className="section-label">LEARNER EXPERIENCES</p><h2>See the journey in <em>their own words.</em></h2><p className="course-feedback-subtitle">Hear from learners about their experience at Smisha Share Market.</p></div><div className="testimonial-nav" aria-label="Video testimonial navigation"><button type="button" onClick={() => scrollTestimonials(-1)} aria-label="Previous video testimonials"><i className="fa-solid fa-arrow-left" /></button><button type="button" onClick={() => scrollTestimonials(1)} aria-label="Next video testimonials"><i className="fa-solid fa-arrow-right" /></button></div></div><div className="testimonial-track" ref={testimonialTrackRef}>{feedbackVideos.map((video, index) => <article className="course-story-card" key={video.name}><a className="course-story-image" href={video.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${video.name}’s feedback on YouTube`}><img className="course-story-portrait" src={video.portrait} alt={`${video.name}, Smisha student`} loading="lazy" decoding="async" /><img className="course-story-logo" src="/assets/smisha-logo-black-transparent.png" alt="" loading="lazy" /><span className="course-story-play" aria-hidden="true"><i className="fa-solid fa-play" /></span></a><div className="course-story-body"><p className="course-story-label">STUDENT FEEDBACK</p><blockquote>Watch {video.name} share {video.name === "Yashi" ? "her" : "his"} learning experience with Smisha Share Market.</blockquote><a className="course-story-link" href={video.url} target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">→</span></a><div className="course-story-person"><div><strong>{video.name}</strong><span>Smisha Student</span></div><em aria-hidden="true">{video.name}</em></div></div></article>)}</div></section>
    <CourseFAQ key={course.slug} course={course} />
    <CourseRegistration course={course} />
    <SiteFooter />
  </main>;
}
