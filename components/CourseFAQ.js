'use client';
import { useState } from 'react';
import './CourseFAQ.css';
import UiArrow from './UiArrow';

const questions = {
  calculators: [
    ['What can I use these calculators for?', 'Explore illustrative estimates for investing, loans, savings, retirement and other financial goals.'],
    ['Are the calculator results guaranteed?', 'No. Results are illustrations based on the inputs and assumptions you provide. Actual outcomes may differ.'],
    ['Can I save more than one calculation?', 'Yes. Add individual calculations to your personal bundle and download a PDF report of those results.'],
    ['Can I change the values used?', 'Yes. Select a calculator and adjust its input fields to recalculate the estimate instantly.'],
  ],
  courses: [
    ['Are any courses suitable for beginners?', 'Yes. Smisha Complete Market Mastery and the Global Forex Program both include beginner-level foundations.'],
    ['Which courses can I explore?', 'Explore Smisha Complete Market Mastery, the W.D. Gann Advance Masterclass and the Global Forex Program.'],
    ['Are the courses available offline?', 'The current course listings describe offline classes. Contact our team for location and availability details.'],
    ['How can I find course fees and schedules?', 'Open a course page to explore its curriculum, or contact our team for current fees and schedules.'],
  ],
  workshops: [
    ['What can I learn in a workshop?', 'Workshop topics vary by session. The upcoming session covers price action, risk planning and building a disciplined trading routine.'],
    ['When is the next workshop?', 'The upcoming workshop date has not yet been announced. Register your interest to receive updates when details are confirmed.'],
    ['Can my organisation host a workshop?', 'Yes. Companies, campuses and communities can submit a workshop request with their audience and learning goals.'],
    ['How can I register my interest?', 'Open the upcoming workshop and select “Notify me when dates open” to share your details with the team.'],
  ],
  'smisha-complete-market-mastery': [
    ['Is this course suitable for beginners?', 'Yes. The course begins with stock market and investing fundamentals and progresses to more advanced topics.'],
    ['What topics are covered in this course?', 'The curriculum covers investing, wealth creation, technical analysis, options, equity research, NISM XV preparation and Forex.'],
    ['Does the course include risk management?', 'Yes. Risk management is included across the investing, technical analysis, options and Forex modules.'],
    ['How can I find the schedule and fees?', 'Please register your interest below or contact our team for the current schedule and fees.'],
  ],
  'wd-gann-advance-masterclass': [
    ['Who is the W.D. Gann masterclass for?', 'This advanced course explores Gann’s price, time and proportion framework. Contact our team to discuss whether it suits your experience.'],
    ['What Gann techniques will I study?', 'The course covers the Square of 9 and 12, time cycles, Gann angles and the Gann Fan, along with their use in case studies.'],
    ['Are Excel calculations and case studies included?', 'Yes. The curriculum includes Excel automation for Gann calculations and case studies covering markets such as NIFTY, gold and crude oil.'],
    ['Does the course cover trading risk?', 'Yes. The curriculum includes position sizing, stop-loss placement, capital protection and trading psychology.'],
  ],
  'global-forex-program': [
    ['Can beginners join the Forex program?', 'Yes. The program starts with Forex market basics, currency pairs, pips and lot sizes before moving to more advanced topics.'],
    ['How long is the Forex program?', 'The program is listed as six weeks. Contact our team to confirm the current schedule and availability.'],
    ['Will I learn about MT4 and MT5?', 'Yes. The execution module covers MT4 and MT5 setup, buy and sell orders, spreads, leverage and margin.'],
    ['Does the program cover risk management?', 'Yes. It covers position sizing, risk percentage, risk-reward, trading discipline and managing emotional decisions.'],
  ],
};

export default function CourseFAQ({ course }) {
  const [active, setActive] = useState(null);
  const items = questions[course.slug] || [];
  const current = active === null ? null : items[active];
  return <div className="landing-page course-faq-wrapper">
    <div className="cta-faq-background">
      <section className="faq-section faq-enhanced" id="faq" aria-labelledby="faq-title">
        <div className="faq-heading">
          <div><p className="section-kicker">CLEAR ANSWERS. SMARTER STARTS.</p>
            <h2 id="faq-title"><strong>Your questions,</strong><span className="faq-title-accent">answered <em className="heading-gold">with clarity.</em></span></h2>
            <p>Practical details about {course.title}, so you can take your next step with confidence.</p>
          </div>
          <a className="faq-all-link" href={["workshops", "courses", "calculators"].includes(course.slug) ? "/contact" : "#enquiry"}>Ask our team <UiArrow className="faq-small-arrow" /></a>
        </div>
        <div className="faq-layout">
          <div className="faq-left-column">
            <div className="faq-list">
              {items.map(([question, answer], index) => <details className="faq-item" key={question} open={active === index}>
                <summary onClick={event => { event.preventDefault(); setActive(value => value === index ? null : index); }}><span className="faq-question-text">{question}</span></summary>
                <p>{answer}</p>
              </details>)}
              <div className="faq-paper-doodle"><UiArrow direction="turn" className="faq-paper-arrow" /><p className="faq-paper-note">Courses. Timings. Guidance.<br />Your questions, answered.</p><UiArrow direction="rays" className="faq-paper-rays" /></div>
            </div>
            <aside className="faq-ask-card">
              <p className="faq-ask-kicker">WE’RE HERE TO HELP</p><h3>Ask anything below <UiArrow className="faq-small-arrow" /></h3>
              <p>Have a question about {course.slug === 'workshops' ? 'a workshop' : 'this course'}? Send it to our team.</p>
              <form className="faq-ask-form" onSubmit={event => { event.preventDefault(); const text = new FormData(event.currentTarget).get('question'); window.location.href = 'mailto:support@smishasharemarket.com?subject=' + encodeURIComponent('Question about ' + course.title) + '&body=' + encodeURIComponent(String(text || '')); }}>
                <label htmlFor="course-faq-question">Your question</label><div><input id="course-faq-question" name="question" placeholder="Type your question..." maxLength="1000" required /><button type="submit" aria-label="Send your question"><UiArrow className="faq-small-arrow" /></button></div>
              </form>
            </aside>
          </div>
          <aside className="faq-answer-panel" aria-live="polite" aria-atomic="true"><p className="faq-answer-kicker">ANSWERS FOR YOU</p><h3 className="faq-answer-title">{current ? current[0] : 'Choose a question'}</h3><p className="faq-answer-copy">{current ? current[1] : 'Select a question to see the answer here.'}</p></aside>
        </div>
      </section>
    </div>
  </div>;
}
