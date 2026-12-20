import { homeHeroFallback } from './HomeHeroFallback';
import { arrowMarkup } from './UiArrow';
import { courses } from '../lib/course-catalog';
import { learnerLocations } from '../lib/learner-locations';

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const instructorImages = { sushil: 'sushil-course-cutout-optimized.webp', 'sushil-navy': 'sushil-navy-hero-cutout.webp', 'sushil-olive': 'sushil-olive-hero-cutout-optimized.webp', 'sushil-black': 'sushil-black-hero-cutout.webp', 'sushil-value': 'sushil-value-course-cutout.webp', navy: 'instructor-navy-course-cutout-optimized.webp', charcoal: 'instructor-charcoal-course-cutout-optimized.webp' };
const initialCourseCards = courses.slice(0, 3).map((course) => {
  const href = `/courses/${encodeURIComponent(course.slug)}`;
  const board = course.boardTitle.split('\n').map(line => `<span>${escapeHtml(line)}</span>`).join('');
  const highlights = course.highlights.map(point => `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${escapeHtml(point)}</span></li>`).join('');
  return `<article class="course-card course-card-link service-card service-card-link"><a class="course-card-top" href="${href}"><div><p class="course-subtitle">${escapeHtml(course.subtitle)}</p><h3>${escapeHtml(course.title)}</h3><p class="course-description">${escapeHtml(course.description)}</p></div><span class="course-card-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span></a><a href="${href}" aria-label="View ${escapeHtml(course.title)}"><div class="course-art course-art--${escapeHtml(course.theme)} course-instructor-art course-media"><div class="course-whiteboard"><span class="course-board-label">SMISHA ACADEMY</span><strong>${board}</strong><i class="course-board-marker"></i></div><div class="course-card-instructor course-card-instructor--${escapeHtml(course.instructor)}"><img loading="lazy" decoding="async" src="/assets/instructors/${escapeHtml(instructorImages[course.instructor] || instructorImages.sushil)}" alt="" /></div><div class="course-card-benefits"><span>Live learning</span><span>Mentor support</span></div></div></a><div class="course-card-facts"><ul class="course-card-highlights">${highlights}</ul><div class="course-card-schedule"><span>${escapeHtml(course.duration)}</span><span>Offline classes</span></div><p class="course-card-fee">Enquire for fees</p><div class="course-card-footer"><a class="course-details-button" href="${href}">View curriculum</a><a class="course-demo-button" href="/contact?course=${encodeURIComponent(course.title)}">Book a free demo class</a></div></div></article>`;
}).join('');
const galleryFallback = `<div class="academy-accordion academy-fallback" aria-label="Inside Smisha Share Market Academy">${[['academy-classroom-01.webp','Live learning in action'],['academy-classroom-02.webp','Focused classroom sessions'],['academy-classroom-03.webp','Practice that feels real'],['academy-office-01.webp','Support behind the scenes'],['academy-office-02.webp','Preparation in progress'],['academy-mentor-cabin-01-optimized.webp','Mentor-led market room']].map(([image,label],index)=>`<div class="academy-accordion-panel${index === 0 ? ' is-active' : ''}"><span class="academy-accordion-media"><img src="/assets/academy-gallery/${image}" alt="${label}" loading="lazy" decoding="async" /></span><span class="academy-accordion-shade"></span><span class="academy-accordion-caption"><i></i><span>${label}</span></span></div>`).join('')}</div>`;
const indiaZones = ['left-upper', 'right-upper', 'left-mid', 'right-mid', 'left-lower', 'right-lower', 'left-far', 'right-far', 'left-bottom', 'right-bottom'];
const indiaCards = learnerLocations.slice(0, indiaZones.length).map((review, index) => `<article class="india-review-card india-review-card--${indiaZones[index]} india-review-card--${escapeHtml(review.size)}${index === 0 ? ' is-active' : ''}"><div class="india-review-card-head"><span class="india-google-brand">Reviews</span></div><div class="india-review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><div class="india-review-profile"><img src="${escapeHtml(review.avatar)}" alt="" loading="lazy" decoding="async" /><div><strong>${escapeHtml(review.studentName)}</strong><small>${escapeHtml(review.city)}, ${escapeHtml(review.state)}</small></div></div><p>${escapeHtml(review.reviewText)}</p></article>`).join('');
export const indiaFallback = `<section class="india-testimonials-section is-visible india-fallback" aria-labelledby="india-fallback-title"><div class="india-testimonials-inner"><header class="india-testimonials-heading"><p class="section-kicker">STUDENTS ACROSS INDIA</p><h2 id="india-fallback-title">Trusted Across India</h2><p>Sample reviews shown for design preview; replace with verified learner feedback before publishing.</p></header><div class="india-review-map-layout"><div class="india-map-panel"><div class="india-map-glow"></div><img class="india-state-map india-fallback-map" src="/assets/maps/india-fallback.svg" alt="Map of India" decoding="async" /></div>${indiaCards}</div><a class="india-map-credit" href="https://www.openstreetmap.org/copyright">Map data &copy; OpenStreetMap contributors</a></div></section>`;

export const landingMarkup = String.raw`
<main class="page-shell">
      <div class="site-topbar">
        <div class="topbar-inner">
          <div class="topbar-contact">
            <a href="mailto:support@smishasharemarket.com"><i class="fa-regular fa-envelope"></i>support@smishasharemarket.com</a>
            <a href="tel:+917420001687"><i class="fa-solid fa-phone"></i>+91 7420001687</a>
            <a href="tel:+917420040030"><i class="fa-solid fa-phone"></i>+91 7420040030</a>
          </div>
          <div class="topbar-socials" aria-label="Social media links">
            <a href="https://www.facebook.com/SmishaShareMarketClasses" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/smisha_share_market?igsh=MXd3bHVpeGhxazNlMA%3D%3D&utm_source=qr" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="https://t.me/smishasharemarket" aria-label="Telegram"><i class="fa-brands fa-telegram"></i></a>
            <a href="https://in.linkedin.com/company/smishasharemarket" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="https://www.youtube.com/@smishasharemarket" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            <a href="https://wa.me/919595150577" target="_blank" rel="noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
          </div>
        </div>
      </div>
      <header class="site-header">
        <a class="brand" href="#top" aria-label="Bisco home">
          <img decoding="async" class="brand-logo" src="/assets/smisha-logo-dark-optimized.webp" alt="Smisha Share Market Classes" />
          <span class="brand-tagline">Share Market Academy</span>
        </a>
        <nav class="desktop-nav" id="primary-navigation" aria-label="Primary navigation">
          <a href="#top">Homepage</a>
          <a href="/about">About Us</a>
          <a href="/courses">Courses</a><a href="/workshops">Workshops</a>
          <a href="#services">Programs <span class="chevron">⌄</span></a>
          <a href="#stories">Mentorship <span class="chevron">⌄</span></a>
          <a href="#pages">Resources <span class="chevron">⌄</span></a>
          <a href="/contact">Contact</a>
        </nav>
        <div class="header-actions">
          <a class="appointment" href="#contact">Book a<br />demo</a>
          <button class="menu-button" type="button" aria-label="Open menu" aria-controls="primary-navigation" aria-expanded="false"><span></span><span></span></button>
        </div>
      </header>

      <section class="hero" id="top" aria-label="Smisha Share Market Academy">
        <div class="home-split-hero-mount">${homeHeroFallback.replace('<section class="bull-review-hero" aria-labelledby="bull-review-title">', '<section class="bull-review-hero" aria-labelledby="bull-review-title"><span class="page-hero-sunlight" aria-hidden="true"><span></span></span>')}</div>
      </section>

      <div class="landing-proof-bridge">
        <div class="home-proof-cards landing-proof-cards" aria-label="Why learners choose Smisha Share Market">
          <article class="home-proof-card"><i class="fa-solid fa-chart-line" aria-hidden="true"></i><div><strong>Live market classes</strong><p>Learn how market decisions take shape on real charts.</p></div></article>
          <article class="home-proof-card"><i class="fa-solid fa-user-tie" aria-hidden="true"></i><div><strong>Expert-led mentorship</strong><p>Get clear guidance from a Pune-based market educator.</p></div></article>
          <article class="home-proof-card"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><div><strong>Risk-first training</strong><p>Build a disciplined approach before you risk capital.</p></div></article>
          <article class="home-proof-card"><i class="fa-solid fa-users" aria-hidden="true"></i><div><strong>2,500+ students trained</strong><p>A growing Pune community learning the market the right way.</p></div></article>
        </div>
      </div>

      <section class="home-offer-strip" aria-label="Market platforms, publications, and course offer">
        <div class="home-offer-content">
          <div class="home-offer-clock" aria-label="Daily countdown resets at midnight India time">
            <div><b data-offer-hours>--</b><span>Hours</span></div><div><b data-offer-minutes>--</b><span>Minutes</span></div><div><b data-offer-seconds>--</b><span>Seconds</span></div>
          </div>
          <div class="home-offer-copy"><strong>30% off on all courses</strong><span>Save on your course today</span></div>
          <a href="/courses">Explore courses</a>
        </div>
        <div class="home-offer-brands" aria-label="Angel One, Dhan, Hindustan Times, Sakal, and Pune Chronicle">
          <div class="home-offer-brands-track" aria-hidden="true">
            <div class="home-offer-brands-group"><img src="/assets/about/angel-one-logo.webp" alt="" /><img src="/assets/about/dhan-logo.webp" alt="" /><img src="/assets/press-logos/hindustan-times.png" alt="" /><img src="/assets/press-logos/sakal.jpg" alt="" /><img src="/assets/press-logos/pune-chronicle.webp" alt="" /></div>
            <div class="home-offer-brands-group"><img src="/assets/about/angel-one-logo.webp" alt="" /><img src="/assets/about/dhan-logo.webp" alt="" /><img src="/assets/press-logos/hindustan-times.png" alt="" /><img src="/assets/press-logos/sakal.jpg" alt="" /><img src="/assets/press-logos/pune-chronicle.webp" alt="" /></div>
          </div>
        </div>
      </section>

      <section class="why-choose-section" aria-labelledby="why-choose-title">
        <div class="why-choose-inner">
          <div class="why-choose-heading">
            <p class="section-kicker">THE SMISHA DIFFERENCE</p>
            <h2 id="why-choose-title">Why choose <em>Smisha?</em></h2>
            <p>Experience, practical learning, and a community that grows together.</p>
          </div>
          <div class="why-choose-list why-choose-centered">
            <article class="why-choose-card">
              <div class="why-choose-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M6 41h37M9 40V29h7v11M20 40V22h7v18M31 40V12h7v28"/><path d="M9 24 20 17l8 1 11-10M34 8h5v5"/><path d="M31 12h7v28h-7z" fill="#D4AF37" fill-opacity=".35"/></svg></div>
              <div class="why-choose-copy"><span>EXPERIENCE THAT MATTERS</span><h3>15+ years of market experience</h3><p>Learn from an approach shaped by over 15 years of market research and experience, with lessons that connect market concepts to real charts and decisions.</p><ul class="why-choose-benefits"><li>Practical chart reading and market structure</li><li>Risk management and disciplined trade planning</li></ul><a class="why-choose-action" href="/courses">Explore our courses</a></div>
              <div class="why-choose-image"><img src="/assets/why-choose/experience.webp" alt="Smisha's 15 years of stock market experience" loading="lazy" decoding="async" /></div>
            </article>
            <svg class="why-choose-connector why-choose-connector--right" viewBox="0 0 140 70" aria-hidden="true"><path d="M12 3 C 8 39, 87 22, 119 58"/><path d="M105 55 L120 59 L119 44"/></svg>
            <article class="why-choose-card why-choose-card--reverse">
              <div class="why-choose-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="5" fill="#D4AF37" fill-opacity=".4"/><path d="M24 2v8M24 38v8M2 24h8M38 24h8"/></svg></div>
              <div class="why-choose-copy"><span>ROOTED IN PUNE</span><h3>A trusted name in Pune</h3><p>Meet the team and experience the learning environment for yourself. Our Pune institute brings classroom guidance and practical market discussions together.</p><ul class="why-choose-benefits"><li>In-person learning and mentor guidance</li><li>Workshops and a community of market learners</li></ul><a class="why-choose-action" href="/contact">Plan your visit</a></div>
              <div class="why-choose-image why-choose-image--press"><img src="/assets/why-choose/pune-chronicle.webp" alt="Pune Chronicle feature about Smisha's financial education workshop" loading="lazy" decoding="async" /></div>
            </article>
            <svg class="why-choose-connector why-choose-connector--left" viewBox="0 0 140 70" aria-hidden="true"><path d="M128 3 C 132 39, 53 22, 21 58"/><path d="M35 55 L20 59 L21 44"/></svg>
            <article class="why-choose-card">
              <div class="why-choose-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M5 17 14 8h20l9 9-19 23L5 17Z" fill="#D4AF37" fill-opacity=".25"/><path d="M5 17 14 8h20l9 9-19 23L5 17Zm0 0h38M14 8l5 9 5 23 5-23 5-9M19 17l5-9 5 9"/></svg></div>
              <div class="why-choose-copy"><span>GROW WITH CONFIDENCE</span><h3>Focused on student success</h3><p>Build skills at your own pace with a clear learning path, practical examples, and guidance that helps you put market concepts into practice.</p><ul class="why-choose-benefits"><li>Build a foundation before moving to advanced topics</li><li>Practice with real charts and guided discussions</li></ul><a class="why-choose-action" href="/courses">Find your learning path</a></div>
              <div class="why-choose-image"><img src="/assets/why-choose/student-success.webp" alt="Student success in stock market learning" loading="lazy" decoding="async" /></div>
            </article>
          </div>
        </div>
      </section>

      <section class="below-hero" id="about" aria-label="Smisha learning programmes">
        <div class="feature-cards">
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true"><i class="fa-solid fa-chart-line"></i></div>
            <div><h2>Technical Analysis &amp;<br />Chart Reading</h2><p>Master price action, trends, and high-probability setups.</p></div>
          </article>
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true"><i class="fa-solid fa-shield-halved"></i></div>
            <div><h2>Risk Management &amp;<br />Position Sizing</h2><p>Protect your capital with disciplined, practical trade plans.</p></div>
          </article>
          <article class="feature-card">
            <div class="feature-icon" aria-hidden="true"><i class="fa-solid fa-people-group"></i></div>
            <div><h2>Live Market<br />Mentorship</h2><p>Build confidence through guided practice and real chart sessions.</p></div>
          </article>
        </div>

        <section class="services-section" id="services" aria-labelledby="services-title">
          <div class="home-courses-slot"><div class="home-courses-carousel home-courses-fallback"><div class="services-heading"><div><p class="section-kicker">Learn With Smisha</p><h2 id="services-title"><strong>Explore our courses.</strong><span>Build your <em class="heading-gold">market</em> edge.</span></h2><p class="section-subheading services-subheading">Learn practical market skills with guided courses designed for every stage of your journey.</p></div><div class="services-actions"><a class="services-button" href="/courses">Explore courses &#8594;</a></div></div><div class="services-carousel-viewport"><div class="services-grid">${initialCourseCards}</div></div></div></div>
        </section>

        <section class="academy-gallery-section" aria-labelledby="academy-gallery-title">
          <div class="academy-gallery-heading"><div><p class="section-kicker">Inside Smisha</p><h2 id="academy-gallery-title" class="academy-gallery-title-slot"><span class="academy-gallery-title-line">See the work behind</span><span class="academy-gallery-title-line academy-gallery-title-accent">stronger <em class="heading-gold">market</em> decisions.</span></h2></div><p>Focused learning, practical preparation, and a team that stays close to every learner's progress.</p></div>
          <div class="academy-gallery-slot">${galleryFallback}</div>
        </section>

        <section class="credibility-section" aria-labelledby="credibility-title">
          <div class="credibility-inner">
            <div class="credibility-heading">
              <p class="credibility-kicker">A MORE THOUGHTFUL START</p>
              <h2 id="credibility-title"><span>Enroll with confidence,</span><strong>in <em class="heading-gold">five</em> simple steps.</strong></h2>
              <p class="credibility-lead">Getting started is simple. Follow these steps to find the learning path that fits your goals.</p>
            </div>
            <div class="enrollment-flow-wrap">
              <svg class="enrollment-connectors" viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden="true">
                <defs><marker id="enrollment-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1l5 3-5 3" fill="none" stroke="currentColor" stroke-width="1.2"/></marker></defs>
                <path d="M180 132 C180 187 260 162 290 216"/><path d="M470 216 C475 158 543 183 565 132"/><path d="M650 132 C650 187 732 162 762 216"/><path d="M940 216 C945 160 1010 182 1030 132"/>
              </svg>
              <ol class="enrollment-flow">
                <li class="enrollment-step"><div class="enrollment-tab"><span>01</span><h3>Explore</h3></div><div class="enrollment-card-body"><span class="enrollment-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M17 27c-3-2.3-4.7-5-4.7-8.5a11.7 11.7 0 0 1 23.4 0c0 3.5-1.7 6.2-4.7 8.5-1.4 1.1-2 2.6-2 4h-10c0-1.4-.6-2.9-2-4Z" fill="#D4AF37" fill-opacity=".28"/><path d="M17 27c-3-2.3-4.7-5-4.7-8.5a11.7 11.7 0 0 1 23.4 0c0 3.5-1.7 6.2-4.7 8.5-1.4 1.1-2 2.6-2 4h-10c0-1.4-.6-2.9-2-4ZM19 35h10m-8 4h6M24 1v4M4 19H1m46 0h-3M8.5 5l2.5 2.5M39.5 5 37 7.5"/></svg></span><p>Browse our courses and discover what you would like to learn.</p></div></li>
                <li class="enrollment-step"><div class="enrollment-tab"><span>02</span><h3>Choose</h3></div><div class="enrollment-card-body"><span class="enrollment-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="5" fill="#D4AF37" fill-opacity=".4"/><path d="M24 2v8M24 38v8M2 24h8M38 24h8"/></svg></span><p>Choose a learning path that suits your experience and goals.</p></div></li>
                <li class="enrollment-step"><div class="enrollment-tab"><span>03</span><h3>Connect</h3></div><div class="enrollment-card-body"><span class="enrollment-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M11 7h19l7 7v27H11zM30 7v7h7M16 18h15M16 23h10M16 28h8"/><circle cx="32" cy="32" r="10" fill="#D4AF37" fill-opacity=".35"/><path d="m27 32 3.5 3.5L37 28"/></svg></span><p>Talk to our team about course details and your questions.</p></div></li>
                <li class="enrollment-step"><div class="enrollment-tab"><span>04</span><h3>Experience</h3></div><div class="enrollment-card-body"><span class="enrollment-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M5 17 14 8h20l9 9-19 23L5 17Z" fill="#D4AF37" fill-opacity=".25"/><path d="M5 17 14 8h20l9 9-19 23L5 17Zm0 0h38M14 8l5 9 5 23 5-23 5-9M19 17l5-9 5 9"/></svg></span><p>Book a free demo to explore the learning experience.</p></div></li>
                <li class="enrollment-step"><div class="enrollment-tab"><span>05</span><h3>Begin</h3></div><div class="enrollment-card-body"><span class="enrollment-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M6 41h37M9 40V29h7v11M20 40V22h7v18M31 40V12h7v28"/><path d="M9 24 20 17l8 1 11-10M34 8h5v5"/><path d="M31 12h7v28h-7z" fill="#D4AF37" fill-opacity=".35"/></svg></span><p>Confirm the details with our team and start learning.</p></div></li>
              </ol>
            </div>
            <a class="credibility-roadmap-link" href="/contact">Talk to our team <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          </div>
        </section>

        <section class="stories-section" id="stories" aria-labelledby="stories-title"><div class="stories-section-grid" aria-hidden="true"></div>
          <div class="stories-header"><p class="section-kicker">Pune Learner Stories</p><h2 id="stories-title"><strong>Real students.</strong><span>Stronger <em class="heading-gold">market</em> decisions.</span></h2><p class="section-subheading stories-subheading">Hear from learners about their experiences and the confidence they built along the way.</p></div>
          <div class="stories-viewport" aria-live="polite">
            <div class="stories-track" data-carousel-track>
              <article class="story-slide" data-story="1">
                <div class="story-thumbnail feedback-video"><a class="student-feedback-frame student-feedback-card feedback-story-card feedback-story-card--yashi" href="https://youtube.com/shorts/TjuVVc2im7Q?si=ZienboG0uouFBPBf" target="_blank" rel="noreferrer" aria-label="Watch Yashi's feedback on YouTube"><div class="feedback-story-copy"><small>STUDENT SUCCESS STORY</small><strong>Yashi</strong><p>Hear it in her own words.</p></div><div class="feedback-story-portrait"><img decoding="async" src="/assets/testimonials/yashi-feedback-scene-v6.webp" alt="Yashi seated in a bright indoor learning lounge" loading="lazy" /></div><img class="feedback-story-brand" src="/assets/smisha-logo-black-transparent.png" alt="" aria-hidden="true" decoding="async" /><span class="feedback-story-play"><i class="fa-solid fa-play" aria-hidden="true"></i> Watch feedback</span></a></div>
                <div class="story-testimonial"><p class="story-label">STUDENT FEEDBACK</p><blockquote>Watch Yashi share her learning experience with Smisha Share Market.</blockquote><a href="https://youtube.com/shorts/TjuVVc2im7Q?si=ZienboG0uouFBPBf" class="story-link" target="_blank" rel="noreferrer">Watch on YouTube <span>➜</span></a><div class="story-person"><div><strong>Yashi</strong><span>Smisha Student</span></div><em>Yashi</em></div></div>
              </article>
              <article class="story-slide" data-story="2">
                <div class="story-thumbnail feedback-video"><a class="student-feedback-frame student-feedback-card feedback-story-card feedback-story-card--anadi" href="https://youtube.com/shorts/R-BCmUC2Xn4?si=bsDnNTGyRAn4IEH5" target="_blank" rel="noreferrer" aria-label="Watch Anadi's feedback on YouTube"><div class="feedback-story-copy"><small>STUDENT SUCCESS STORY</small><strong>Anadi</strong><p>Hear it in his own words.</p></div><div class="feedback-story-portrait"><img decoding="async" src="/assets/testimonials/anadi-feedback-scene-v6.webp" alt="Anadi seated in a bright living room" loading="lazy" /></div><img class="feedback-story-brand" src="/assets/smisha-logo-black-transparent.png" alt="" aria-hidden="true" decoding="async" /><span class="feedback-story-play"><i class="fa-solid fa-play" aria-hidden="true"></i> Watch feedback</span></a></div>
                <div class="story-testimonial"><p class="story-label">STUDENT FEEDBACK</p><blockquote>Watch Anadi share his learning experience with Smisha Share Market.</blockquote><a href="https://youtube.com/shorts/R-BCmUC2Xn4?si=bsDnNTGyRAn4IEH5" class="story-link" target="_blank" rel="noreferrer">Watch on YouTube <span>➜</span></a><div class="story-person"><div><strong>Anadi</strong><span>Smisha Student</span></div><em>Anadi</em></div></div>
              </article>
              <article class="story-slide" data-story="3">
                <div class="story-thumbnail feedback-video"><a class="student-feedback-frame student-feedback-card feedback-story-card feedback-story-card--amit" href="https://youtube.com/shorts/G7krrQzBoPA?si=W_u_MjEX72NU-xRn" target="_blank" rel="noreferrer" aria-label="Watch Amit's feedback on YouTube"><div class="feedback-story-copy"><small>STUDENT SUCCESS STORY</small><strong>Amit</strong><p>Hear it in his own words.</p></div><div class="feedback-story-portrait"><img decoding="async" src="/assets/testimonials/amit-feedback-scene-v6.webp" alt="Amit seated at a study table" loading="lazy" /></div><img class="feedback-story-brand" src="/assets/smisha-logo-black-transparent.png" alt="" aria-hidden="true" decoding="async" /><span class="feedback-story-play"><i class="fa-solid fa-play" aria-hidden="true"></i> Watch feedback</span></a></div>
                <div class="story-testimonial"><p class="story-label">STUDENT FEEDBACK</p><blockquote>Watch Amit share his learning experience with Smisha Share Market.</blockquote><a href="https://youtube.com/shorts/G7krrQzBoPA?si=W_u_MjEX72NU-xRn" class="story-link" target="_blank" rel="noreferrer">Watch on YouTube <span>→</span></a><div class="story-person"><div><strong>Amit</strong><span>Smisha Student</span></div><em>Amit</em></div></div>
              </article>
            </div>
          </div>
          <div class="story-carousel-controls"><div class="story-progress" aria-hidden="true"><span class="active"></span><span></span><span></span></div><div class="story-arrows"><button type="button" data-story-prev aria-label="Previous learner story"><span aria-hidden="true">‹</span></button><button type="button" data-story-next aria-label="Next learner story"><span aria-hidden="true">›</span></button></div></div>
        </section>

        <div class="india-testimonials-slot">${indiaFallback}</div>

        <div class="cta-faq-background">
        <section class="faq-section" id="faq" aria-labelledby="faq-title">
          <div class="faq-heading">
            <div>
              <p class="section-kicker">CLEAR ANSWERS. SMARTER STARTS.</p>
              <h2 id="faq-title"><strong>Your questions,</strong><span class="faq-title-accent">answered <em class="heading-gold">with clarity.</em></span></h2>
              <p>Practical details for learners ready to take their first confident step into the market.</p>
            </div>
            <a class="faq-all-link" href="/contact">Ask our team <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div class="faq-layout">
            <div class="faq-left-column"><div class="faq-list">
              <details class="faq-item"><summary><span class="faq-question-text">Are your stock market courses suitable for beginners?</span></summary><p>Yes. We begin with clear fundamentals and build step by step, so you can learn with confidence even if you are completely new to the market.</p></details>
              <details class="faq-item"><summary><span class="faq-question-text">Do you provide live market sessions?</span></summary><p>Yes. Our learning experience includes practical chart discussions and live-market guidance to help you connect concepts with real trading situations.</p></details>
              <details class="faq-item"><summary><span class="faq-question-text">Which markets and strategies can I learn?</span></summary><p>You can learn equity, derivatives, forex, and crypto concepts along with technical analysis, risk management, and trading psychology.</p></details>
              <details class="faq-item"><summary><span class="faq-question-text">Are the classes available online and offline?</span></summary><p>Yes. Smisha Share Market offers flexible learning options so you can choose the format that best fits your schedule and learning style.</p></details>
              <div class="faq-paper-doodle">${arrowMarkup("turn","faq-paper-arrow")}<p class="faq-paper-note">Courses. Timings. Guidance.<br />Your questions, answered.</p>${arrowMarkup("rays","faq-paper-rays")}</div>
            </div>
<aside class="faq-ask-card"><p class="faq-ask-kicker">WE’RE HERE TO HELP</p><h3>Ask anything below ${arrowMarkup("right","faq-small-arrow")}</h3><p>Have a question about learning with Smisha? Send it to our team.</p><form class="faq-ask-form"><label for="home-faq-question">Your question</label><div><input id="home-faq-question" name="question" placeholder="Type your question..." required maxlength="1000" /><button type="submit" aria-label="Send your question">${arrowMarkup("right","faq-small-arrow")}</button></div></form></aside></div>
            <aside class="faq-answer-panel" aria-live="polite" aria-atomic="true"><p class="faq-answer-kicker">ANSWERS FOR YOU</p><h3 class="faq-answer-title">Choose a question</h3><p class="faq-answer-copy">Select a question to see the answer here.</p></aside>
          </div>
        </section>
        </div>

        <div class="home-location-slot"></div>

        <div class="cta-faq-background">
        <section class="final-demo-cta" id="book-demo" aria-labelledby="final-demo-title">
          <div class="final-demo-art" aria-hidden="true">
            <span class="final-demo-art-circle final-demo-art-circle-left"></span><span class="final-demo-art-circle final-demo-art-circle-right"></span>
            <img class="final-demo-art-group final-demo-art-left" src="/assets/market-cta-learners.webp" alt="" width="612" height="625" loading="lazy" decoding="async" />
            <img class="final-demo-art-group final-demo-art-right" src="/assets/market-cta-investors.webp" alt="" width="644" height="585" loading="lazy" decoding="async" />
          </div>
          <div class="final-demo-content-slot">
          <div class="final-demo-card">
            <h2 id="final-demo-title">Get tomorrow&apos;s<br /><span>competitive <em class="heading-gold">edge</em> today</span></h2>
            <p class="final-demo-copy">Start with a free demo and discover a practical learning path built around your market goals.</p>
            <button class="final-demo-button" type="button" data-open-conversation>Let&apos;s Start a Conversation <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
          </div>
          </div>
        </section>
        </div>


      </section>
</main>
`;
