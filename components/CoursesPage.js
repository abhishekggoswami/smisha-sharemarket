'use client';
import SiteHeader from './SiteHeader';
import HeroAccent from './HeroAccent';
import CourseCard from './CourseCard';
import { courses } from '../lib/course-catalog';
import './CoursesReview.css';

import { useState } from 'react';
import { SiteCTA, SiteFooter } from './SharedSiteSections';
import CourseFAQ from './CourseFAQ';



const courseSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function CoursesPage() {

  const [selectedCourse, setSelectedCourse] = useState(null);
  return <main className="course-shell courses-review-shell">
    <SiteHeader active="Courses" demoHref="/contact" referenceHome />
    <section className="courses-reference-hero" aria-labelledby="courses-title">
        <HeroAccent />
      <div className="courses-reference-copy">
        <p className="courses-reference-kicker">OUR COURSES</p>
        <h1 id="courses-title">Market learning programs <em>for real investors.</em></h1>
        <p>Structured, practical market education shaped by live examples, clear guidance and experienced mentors.</p>
        <a className="course-primary-button" href="#course-list"><i className="fa-solid fa-graduation-cap" aria-hidden="true" /> Explore all courses <i className="fa-solid fa-arrow-down" aria-hidden="true" /></a>
      </div>
      <div className="courses-reference-stage">
        <div className="courses-hero-marquee" aria-hidden="true">{[0,1,2].map(row => <div className="courses-hero-marquee-row" key={row}><div className="courses-hero-marquee-track"><span>COURSES · COURSES · COURSES · </span><span>COURSES · COURSES · COURSES · </span></div></div>)}</div>
        <svg className="courses-reference-trim" viewBox="0 0 900 500" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="courses-trim-gold" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#b68a35"/><stop offset=".32" stopColor="#f4db9c"/><stop offset=".56" stopColor="#fff4d5"/><stop offset=".8" stopColor="#c59a42"/><stop offset="1" stopColor="#f5dfab"/>
              </linearGradient>
            </defs>
            <path d="M0 0H585C340 0 300 500 0 500Z" fill="url(#courses-trim-gold)"/>
            <path d="M0 0H530C295 0 265 500 0 500Z" fill="#faf8f3"/>
            <path d="M530 0C295 0 265 500 0 500" fill="none" stroke="#fff2d2" strokeWidth="2"/>
          </svg>
        <div className="courses-mentor-heading"><span /> LEARN FROM MARKET MENTORS</div>
        <div className="courses-mentor-lineup">
          <figure><img src="/assets/instructors/instructor-charcoal-course-cutout-optimized.webp" alt="Rahul Kotkar" /><figcaption><strong>Rahul Kotkar</strong><span>Trainer</span></figcaption></figure>
          <figure className="courses-mentor-lead"><img src="/assets/instructors/sushil-olive-hero-cutout-optimized.webp" alt="Sushil Kumar Kamboj" /><figcaption><strong>Sushil Kumar Kamboj</strong><span>Managing Director</span></figcaption></figure>
          <figure><img src="/assets/instructors/instructor-navy-course-cutout-optimized.webp" alt="Nitin Kumar" /><figcaption><strong>Nitin Kumar</strong><span>Manager</span></figcaption></figure>
        </div>
      </div>
    </section>
    <section className="course-intro" id="course-list" aria-labelledby="course-list-heading"><div><p className="section-label">OUR COURSE LIBRARY</p><h2 id="course-list-heading">Learn the skills that make <strong>every decision clearer.</strong></h2></div><p>Choose a focused starting point or build your capability across investing, trading, research and certification.</p></section>
    <section className="course-grid" aria-label="Courses">{courses.map(course=><CourseCard key={course.slug} course={course}/>)}</section>
    <SiteCTA><span>Let’s find the right</span><br /><strong>learning path for you.</strong></SiteCTA>
    <CourseFAQ course={{ slug: "courses", title: "Smisha courses" }} />
    <SiteFooter />
    {selectedCourse && <div className="curriculum-dialog" role="dialog" aria-modal="true" aria-labelledby="curriculum-title" onClick={() => setSelectedCourse(null)}><div className="curriculum-panel" onClick={(event) => event.stopPropagation()}><button className="dialog-close" type="button" onClick={() => setSelectedCourse(null)} aria-label="Close curriculum"><i className="fa-solid fa-xmark" /></button><p className="section-label">COURSE CURRICULUM</p><p className="dialog-subtitle">{selectedCourse.subtitle}</p><h2 id="curriculum-title">{selectedCourse.title}</h2><p className="dialog-description">{selectedCourse.description}</p><div className="dialog-stats"><span><i className="fa-regular fa-clock" /> {selectedCourse.duration}</span><span><i className="fa-solid fa-signal" /> {selectedCourse.level}</span></div><ol className="module-list">{selectedCourse.modules.map((module, index) => <li key={module}><span>{String(index + 1).padStart(2, '0')}</span>{module}</li>)}</ol><a className="course-primary-button dialog-cta" href="mailto:support@smishasharemarket.com">Enquire about this course <i className="fa-solid fa-arrow-right" /></a></div></div>}
  </main>;
}
