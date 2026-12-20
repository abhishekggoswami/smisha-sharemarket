import { courses } from '../lib/course-catalog';
import PageFooterCTA from './PageFooterCTA';
import UiArrow from './UiArrow';

export default function GlobalFooter() {
  return <><PageFooterCTA /><footer className="smisha-global-footer" id="contact">
    <div className="smisha-footer-inner">

      <div className="smisha-footer-invite"><p>INTERESTED IN LEARNING MORE?</p><a className="smisha-footer-connect" href="/contact" aria-label="Connect with us"><span className="smisha-footer-marquee" aria-hidden="true"><span>Connect with us <UiArrow direction="diagonal" className="smisha-footer-marquee-arrow" /> &nbsp; Connect with us <UiArrow direction="diagonal" className="smisha-footer-marquee-arrow" /> &nbsp;</span><span>Connect with us <UiArrow direction="diagonal" className="smisha-footer-marquee-arrow" /> &nbsp; Connect with us <UiArrow direction="diagonal" className="smisha-footer-marquee-arrow" /> &nbsp;</span></span></a></div>
      <div className="smisha-footer-columns">
        <div className="smisha-footer-about"><a className="smisha-footer-brand" href="/" aria-label="Smisha Share Market Classes home"><img src="/assets/smisha-logo-dark-optimized.webp" alt="Smisha Share Market Classes" loading="lazy" /></a><p>Practical market education for learners ready to grow with knowledge and confidence.</p><div className="smisha-footer-social"><a href="https://www.instagram.com/smisha_share_market?stkn=c2ltZjM4NHI0NWtl" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a><a href="https://www.linkedin.com/company/smishasharemarket/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in" /></a><a href="https://youtube.com/@smishasharemarket?si=qjirOFVlyB8LjEW_" target="_blank" rel="noreferrer" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a><a href="https://wa.me/919595150577" target="_blank" rel="noreferrer" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a></div></div>
        <nav aria-label="Course links"><h2>Explore courses</h2>{courses.slice(0,5).map(course=><a key={course.slug} href={`/courses/${course.slug}`}>{course.title} <UiArrow direction="diagonal" className="smisha-footer-arrow" /></a>)}<a href="/courses">View all courses <UiArrow className="smisha-footer-arrow" /></a></nav>
        <div className="smisha-footer-contact"><h2>Get in touch</h2><a href="mailto:support@smishasharemarket.com">support@smishasharemarket.com <UiArrow direction="diagonal" className="smisha-footer-arrow" /></a><a href="tel:+917420001687">+91 74200 01687 <UiArrow direction="diagonal" className="smisha-footer-arrow" /></a><a href="/contact">Visit our contact page <UiArrow className="smisha-footer-arrow" /></a></div>
      </div>
      <div className="smisha-footer-bottom"><p>© {new Date().getFullYear()} Smisha Share Market Classes. All rights reserved.</p><div><a href="/terms-and-conditions">Terms &amp; Conditions</a><a href="/privacy-policy">Privacy Policy</a><a href="/legal">Legal</a></div></div>
    </div>
  </footer></>;
}