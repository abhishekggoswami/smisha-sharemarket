"use client";

import { useEffect, useRef, useState } from "react";
import SiteHeader from "./SiteHeader";
import { SiteFooter } from "./SharedSiteSections";
import { pastWorkshops } from "../lib/workshops";
import "./AboutReview.css";

function CommitmentIcon({ icon }) {
  const icons = {
    "fa-shield-halved": <svg viewBox="0 0 48 48" fill="none"><path d="M24 5 39 11v12c0 10-6 16-15 21C15 39 9 33 9 23V11Z" fill="#D4AF37" fillOpacity=".28"/><path d="M24 5 39 11v12c0 10-6 16-15 21C15 39 9 33 9 23V11ZM24 10 14 14v9c0 7 3.5 12 10 16"/><path className="commitment-check" d="m17 24 5 5 10-11"/></svg>,
    "fa-feather-pointed": <svg viewBox="0 0 48 48" fill="none"><path d="M17 27c-3-2.3-4.7-5-4.7-8.5a11.7 11.7 0 0 1 23.4 0c0 3.5-1.7 6.2-4.7 8.5-1.4 1.1-2 2.6-2 4h-10c0-1.4-.6-2.9-2-4Z" fill="#D4AF37" fillOpacity=".28"/><path d="M17 27c-3-2.3-4.7-5-4.7-8.5a11.7 11.7 0 0 1 23.4 0c0 3.5-1.7 6.2-4.7 8.5-1.4 1.1-2 2.6-2 4h-10c0-1.4-.6-2.9-2-4ZM19 35h10m-8 4h6M24 1v4M4 19H1m46 0h-3M8.5 5l2.5 2.5M39.5 5 37 7.5"/></svg>,
    "fa-chart-line": <svg viewBox="0 0 48 48" fill="none"><path d="M6 41h37M9 40V29h7v11M20 40V22h7v18M31 40V12h7v28"/><path d="M9 24 20 17l8 1 11-10M34 8h5v5"/><path d="M31 12h7v28h-7z" fill="#D4AF37" fillOpacity=".35"/></svg>,
    "fa-circle-check": <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="5" fill="#D4AF37" fillOpacity=".4"/><path d="M24 2v8M24 38v8M2 24h8M38 24h8"/></svg>,
    "fa-rocket": <svg viewBox="0 0 48 48" fill="none"><path d="M19 29c3-13 10-21 24-24-1 15-9 23-22 27Z" fill="#D4AF37" fillOpacity=".28"/><path d="M19 29c3-13 10-21 24-24-1 15-9 23-22 27L14 25l5-8 7-1M21 32l-1 7-8 4 2-13M14 25l-7 2 2-8 10-2"/><circle cx="31" cy="17" r="4.5"/><path className="commitment-flame" d="M15 34 7 42m5-11-7 7m14-1-7 7"/></svg>,
  };
  return <span className="commitment-icon" aria-hidden="true">{icons[icon]}</span>;
}

const principles = [
  [
    "fa-chart-line",
    "Learn through application",
    "Convert ideas into reliable habits with real charts, guided examples, and focused practice.",
  ],
  [
    "fa-compass",
    "Act with a plan",
    "Follow a structured routine that puts preparation, exposure management, and risk first.",
  ],
  [
    "fa-people-group",
    "Advance together",
    "Build momentum with mentors and peers who keep your development on track.",
  ],
];

const learningReasons = [
  [
    "Built for every starting point",
    "Follow a clear path from the essentials to advanced setups, strategies, and risk awareness.",
  ],
  [
    "Market-led practice",
    "Work with live charts, indicators, and real scenarios instead of studying ideas in isolation.",
  ],
  [
    "Guided live learning",
    "Join market walkthroughs, get questions answered, and receive ongoing direction from mentors.",
  ],
  [
    "Calm, consistent trading",
    "Strengthen risk habits, emotional control, and the patience behind sustainable decisions.",
  ],
];

const tradingValues = [
  [
    "fa-shield-halved",
    "Transparent by design",
    "Receive honest explanations and realistic expectations at every stage of learning.",
  ],
  [
    "fa-feather-pointed",
    "Keep it clear",
    "Turn complex market ideas into simple, logical steps you can follow.",
  ],
  [
    "fa-chart-line",
    "Learn in context",
    "Connect theory to charts, price movement, and the situations traders see each day.",
  ],
  [
    "fa-circle-check",
    "Lead with discipline",
    "Make room for sensible risk limits, composure, and repeatable decision-making.",
  ],
  [
    "fa-rocket",
    "Improve over time",
    "Refine your approach as markets change and your experience grows.",
  ],
];

const proofPoints = [
  ["8+", "years in active markets"],
  ["100s", "learners supported"],
  ["Live", "market-led learning"],
];

const trustStats = [
  ["8+", "years of experience"],
  ["100+", "successful courses"],
  ["12+", "expert mentors"],
  ["1,100+", "happy traders"],
];

function PastWorkshopSlideshow() {
  const photos = pastWorkshops[0]?.photos ?? [];
  const [activePhoto, setActivePhoto] = useState(0);
  const previewsRef = useRef(null);
  const lastPreviewInteraction = useRef(0);

  useEffect(() => {
    if (
      photos.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return undefined;
    const timer = window.setInterval(() => {
      if (!document.hidden && (!window.matchMedia("(max-width: 640px)").matches || Date.now() - lastPreviewInteraction.current >= 4800))
        setActivePhoto((current) => (current + 1) % photos.length);
    }, window.matchMedia("(max-width: 640px)").matches ? 5000 : 3000);
    return () => window.clearInterval(timer);
  }, [activePhoto, photos.length]);

  useEffect(() => {
    const previews = previewsRef.current;
    const selected = previews?.children[activePhoto];
    if (!previews || !selected || !previews.clientWidth) return;
    const start = selected.offsetLeft;
    const end = start + selected.offsetWidth;
    let left = previews.scrollLeft;
    if (start < left) left = start;
    else if (end > left + previews.clientWidth) left = end - previews.clientWidth;
    else return;
    previews.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [activePhoto]);

  if (!photos.length) return null;

  return <>
    <div className="about-workshop-mobile-gallery" aria-label="Highlights from Smisha past workshops">
      <figure className="about-workshop-mobile-feature">
        <img src={photos[activePhoto].src} alt={photos[activePhoto].alt} decoding="async" />
        <figcaption>{photos[activePhoto].alt}</figcaption>
      </figure>
      <div className="about-workshop-mobile-previews" role="group" aria-label="Choose a workshop photo" ref={previewsRef} onPointerDown={() => { lastPreviewInteraction.current = Date.now(); }}>
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className={`about-workshop-mobile-preview${index === activePhoto ? " is-active" : ""}`}
            aria-label={`Show photo ${index + 1}: ${photo.alt}`}
            aria-pressed={index === activePhoto}
            onFocus={() => { lastPreviewInteraction.current = Date.now(); }}
            onClick={() => setActivePhoto(index)}
          >
            <img src={photo.src} alt="" decoding="async" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
    <div
      className="about-workshop-slideshow"
      role="list"
      aria-label="Highlights from Smisha past workshops"
    >
      {photos.map((photo, index) => (
        <button
          key={photo.src}
          className={`about-workshop-panel${index === activePhoto ? " is-active" : ""}`}
          type="button"
          role="listitem"
          aria-label={photo.alt}
          aria-pressed={index === activePhoto}
          onMouseEnter={() => setActivePhoto(index)}
          onFocus={() => setActivePhoto(index)}
          onClick={() => setActivePhoto(index)}
        >
          <span className="about-workshop-media">
            <img
              src={photo.src}
              alt={index === activePhoto ? photo.alt : ""}
              aria-hidden={index !== activePhoto}
              decoding="async"
              loading={index < 2 ? "eager" : "lazy"}
            />
          </span>
          <span className="about-workshop-shade" aria-hidden="true" />
          <span className="about-workshop-caption">
            <i aria-hidden="true" />
            <span>{photo.alt}</span>
          </span>
        </button>
      ))}
    </div>
  </>;
}

export default function AboutPage() {
  return (
    <main className="course-shell about-page-shell">
      <SiteHeader active="About Us" demoHref="#contact" referenceHome />

      <section className="about-page-hero about-reference-hero" aria-labelledby="about-page-title">
        <div className="about-reference-art">
          <img src={pastWorkshops[0].photos[6].src} alt={pastWorkshops[0].photos[6].alt} fetchPriority="high" />
          <svg className="about-reference-ribbon" viewBox="0 0 900 500" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="about-ribbon-gold" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#b68a35"/><stop offset=".32" stopColor="#f4db9c"/><stop offset=".56" stopColor="#fff4d5"/><stop offset=".8" stopColor="#c59a42"/><stop offset="1" stopColor="#f5dfab"/>
              </linearGradient>
            </defs>
            <path d="M0 0H585C340 0 300 500 0 500Z" fill="url(#about-ribbon-gold)"/>
            <path d="M0 0H530C295 0 265 500 0 500Z" fill="#faf8f3"/>
            <path d="M530 0C295 0 265 500 0 500" fill="none" stroke="#fff2d2" strokeWidth="2"/>
          </svg>
        </div>
        <div className="about-page-hero-inner">
          <div>
            <p className="course-kicker">ABOUT US</p>
            <h1 id="about-page-title">A Trusted<br className="about-title-break" /> Share Market Academy <em>for Pune Learners</em></h1>
            <p>Real knowledge, practical training and continuous mentorship to build confident investors and traders.</p>
            <a className="course-primary-button" href="#about-story-title">
              <i className="fa-regular fa-bookmark" aria-hidden="true" /> Know Our Story <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="about-who" aria-labelledby="about-who-title">
        <div className="about-who-intro">
          <p className="about-who-kicker">MEET SMISHA</p>
          <h2 id="about-who-title">A practical place to learn the markets</h2>
          <p className="about-who-subtitle">
            Market education for informed trading choices
          </p>
          <div className="about-who-rule" aria-hidden="true" />
          <div className="about-who-copy">
            <p>
              <strong>Smisha Share Market</strong> gives aspiring traders and
              investors the knowledge, tools, and direction to approach the
              market with greater certainty. Drawing on{" "}
              <strong>more than eight years of active market experience</strong>
              , we have supported hundreds of learners as they develop
              confidence and make clearer decisions.
            </p>
            <p>
              Our team teaches from experience, not from theory alone. As{" "}
              <strong>active market participants</strong>, we keep every lesson
              simple, actionable, and connected to the decisions learners face
              in real conditions.
            </p>
          </div>
          <div
            className="about-proof-strip"
            aria-label="Smisha experience at a glance"
          >
            {proofPoints.map(([value, label]) => (
              <article key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
          <h3>What sets us apart?</h3>
          <div className="about-learning-reasons">
            {learningReasons.map(([title, copy], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h4>{title}</h4>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-belief about-commitments" aria-labelledby="about-belief-title">
        <div className="commitments-header">
          <p className="commitments-kicker">OUR TEACHING COMMITMENTS</p>
          <h2 id="about-belief-title">The principles <em>we stand for.</em></h2>
          <p className="commitments-subtitle">Your progress, thoughtfully supported.</p>
        </div>
        <div className="commitments-grid">
          {tradingValues.map(([icon, title, copy]) => (
            <article className="commitment-card" key={title}>
              <h3>{title}</h3>
              <div className="commitment-card-body">
                <CommitmentIcon icon={icon} />
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="commitments-signoff"><span />Study. Practise. Progress.<span /></div>
        <div className="commitments-foundation">
          <div className="commitments-narrative">
          <p>
            <strong>Smisha Share Market</strong> offers hands-on market
            education for first-time learners and experienced traders alike.
            Over more than six years, we have helped hundreds of students build
            skills in trading, technical analysis, and risk planning so they can
            participate with greater confidence and consistency.
          </p>
          <p>
            Whether you are taking your first steps or refining an established
            method, you will find expert input, practical tools, and ongoing
            support designed to help you trade independently and with
            discipline.
          </p>
          </div>
          <div className="commitments-pillars">
            <article>
              <i className="fa-solid fa-lightbulb" aria-hidden="true" />
              <h3>Our Vision</h3>
              <p>
                To help shape a more confident community of market learners
                across India through clarity, sound habits, and a long-term
                perspective.
              </p>
            </article>
            <article>
              <i className="fa-solid fa-trophy" aria-hidden="true" />
              <h3>Our Mission</h3>
              <p>
                To make market education easier to access through structured,
                practical teaching, live-market context, and meaningful
                mentorship.
              </p>
            </article>
          </div>

        </div>
      </section>

      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story-media">
          <img
            src={pastWorkshops[0].photos[0].src}
            alt={pastWorkshops[0].photos[0].alt}
          />
          <span>SMISHA SHARE MARKET · LIVE LEARNING</span>
        </div>
        <div className="about-story-copy">
          <p className="section-label">OUR STORY</p>
          <h2 id="about-story-title">
            We make the market
            <br />
            <strong>more approachable.</strong>
          </h2>
          <p>
            Markets can feel overwhelming when learning stays theoretical. At
            Smisha, our focus is on helping learners connect concepts with the
            situations they will actually encounter: reading charts,
            understanding risk, building a process, and asking better questions.
          </p>
          <p>
            Whether you are taking your first step or refining an existing
            approach, our learning experience is built to be clear, practical,
            and grounded in long-term thinking.
          </p>
        </div>
      </section>

      <section className="about-principles" aria-labelledby="principles-title">
        <div className="about-section-heading">
          <p className="section-label">HOW WE HELP YOU GROW</p>
          <h2 id="principles-title">
            Build market skills
            <br />
            <strong>that work in practice.</strong>
          </h2>
        </div>
        <div className="about-principles-grid">
          {principles.map(([icon, title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <i className={`fa-solid ${icon}`} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="about-trust-section"
        aria-labelledby="about-trust-title"
      >
        <div className="about-trust" aria-labelledby="about-trust-title">
          <h3 id="about-trust-title">Trusted by 1,000+ traders across India</h3>
          <div className="about-trust-stats">
            {trustStats.map(([value, label]) => (
              <article key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
          <PastWorkshopSlideshow />
        </div>
      </section>

      <section
        className="about-associations"
        aria-labelledby="associations-title"
      >
        <p className="about-associations-kicker">Our market ecosystem</p>
        <h2 id="associations-title">Officially associated with</h2>
        <div className="about-associations-logos">
          <div className="about-association-logo">
            <img
              src="/assets/about/angel-one-logo.webp"
              alt="Angel One"
              width="650"
              height="200"
              decoding="async"
            />
          </div>
          <div className="about-association-logo">
            <img
              src="/assets/about/dhan-logo.webp"
              alt="Dhan"
              width="484"
              height="200"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="about-vision" aria-labelledby="vision-title">
        <div className="about-vision-heading">
          <p className="section-label">LOOKING AHEAD</p>
          <h2 id="vision-title">
            Make informed choices
            <br />
            <strong>feel within reach.</strong>
          </h2>
        </div>
        <p>
          We want useful financial education to be accessible from day one. By
          combining clear teaching, hands-on market exposure, and dependable
          guidance, we help learners participate thoughtfully and make more
          considered decisions.
        </p>
      </section>

      <SiteFooter hideContactStrip />
    </main>
  );
}
