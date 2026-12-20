'use client';
import { useState } from 'react';
import './CourseRegistration.css';

export default function CourseRegistration({ course }) {
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'Course Enquiry',
          form: 'Course detail enquiry',
          sourcePage: location.pathname,
          name: data.get('name'),
          phone: data.get('phone'),
          email: data.get('email'),
          interest: course.title,
          message: data.get('message'),
          consent: data.get('consent') === 'yes',
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Unable to submit your request.');
      form.reset();
      setStatus('success');
    } catch (err) {
      setError(err.message || 'Unable to submit your request.');
      setStatus('');
    }
  }

  return <section className="course-registration" id="enquiry" aria-labelledby="registration-title">
    <div className="course-registration-inner">
      <div className="course-registration-intro">
        <p className="course-registration-kicker">YOUR NEXT STEP STARTS HERE</p>
        <h2 id="registration-title">Register for<br /><em>this course.</em></h2>
        <p>Interested in {course.title}? Share your details and our team will get in touch to help you get started.</p>
      </div>
      <form className="course-registration-form" onSubmit={submit}>
        <label><span>Name</span><input name="name" placeholder="Name" autoComplete="name" required /></label>
        <label><span>Phone number</span><input name="phone" type="tel" placeholder="Phone number" autoComplete="tel" required /></label>
        <label><span>Email address (optional)</span><input name="email" type="email" placeholder="Email address (optional)" autoComplete="email" /></label>
        <label><span>Message (optional)</span><textarea name="message" rows="3" placeholder="Message (optional)" /></label>
        <label className="course-registration-consent"><input type="checkbox" name="consent" value="yes" required /><span>I agree to be contacted by Smisha about this course.</span></label>
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Register interest'} <span aria-hidden="true">↗</span></button>
        {status === 'success' && <p className="course-registration-status" role="status">Thank you! Your request has been recorded. Our team will be in touch.</p>}
        {error && <p className="course-registration-error" role="alert">{error}</p>}
      </form>
    </div>
    <div className="course-registration-skyline" aria-hidden="true"><img src="/assets/pune-skyline.webp" alt="" loading="lazy" decoding="async" /></div>
  </section>;
}
