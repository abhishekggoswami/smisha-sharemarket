'use client';

import { useState } from 'react';

export default function CourseOfferStrip({ course }) {
  const [paused, setPaused] = useState(false);
  const benefits = [...(course.highlights ?? []).slice(0, 5), course.mode || 'Ask about class formats'];
  const renderBenefits = () => benefits.map((benefit, index) => <li key={index}><span>{benefit}</span></li>);

  return (
    <section className="course-offer-strip" aria-label={`Daily countdown and reasons to take ${course.title}`}>
      <div className="course-offer-timer">
        <div className="course-offer-clock" data-offer-clock role="timer" aria-label="Time until midnight in India" aria-live="off">
          {['hours', 'minutes', 'seconds'].map(unit => (
            <span key={unit}><b suppressHydrationWarning {...{[`data-offer-${unit}`]: ''}}>--</b><small>{unit}</small></span>
          ))}
        </div>
        <div className="course-offer-prompt">
          <strong>Daily countdown</strong>
          <a href="#enquiry">Book a free demo <i className="fa-solid fa-arrow-right" aria-hidden="true" /></a>
        </div>
      </div>
      <div className="course-offer-benefits">
        <div className="course-offer-ticker" aria-label="Course benefits">
          <div className={`course-offer-track${paused ? ' is-paused' : ''}`}>
            <ul className="course-offer-cars">{renderBenefits()}</ul>
            <ul className="course-offer-cars" aria-hidden="true">{renderBenefits()}</ul>
          </div>
        </div>
        <button className="course-offer-motion" type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play course benefits' : 'Pause course benefits'}>
          <i className={`fa-solid ${paused ? 'fa-play' : 'fa-pause'}`} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
