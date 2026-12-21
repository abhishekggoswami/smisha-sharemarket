'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';

gsap.registerPlugin(GSAPSplitText);

// Existing homepage islands own their own SplitText animations.
const OWNED_HEADINGS = new Set([
  'why-choose-title', 'services-title', 'academy-gallery-title',
  'credibility-title', 'stories-title', 'faq-title',
  'india-testimonials-title', 'india-fallback-title', 'market-growth-title',
]);
const SELECTOR = 'main section h1, main section h2, main section[aria-labelledby] h3[id]';

export default function SectionHeadingMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    let mutations;
    let scanFrame = 0;
    let started = false;
    let seen = new WeakSet();
    const active = new Map();

    const restore = (element) => {
      const item = active.get(element);
      if (!item) return;
      active.delete(element);
      item.tween?.kill();
      item.split.revert();
    };

    const animate = (element) => {
      if (!element.isConnected || preference.matches || element.querySelector('.split-text')) return;
      let split;
      try {
        split = new GSAPSplitText(element, {
          type: 'words, chars',
          wordsClass: 'section-heading-word',
          charsClass: 'section-heading-char',
          reduceWhiteSpace: false,
        });
        if (!split.chars.length) { split.revert(); return; }
        const item = { split, tween: null };
        active.set(element, item);
        const sharedFaq = element.id === 'faq-title' && Boolean(element.closest('.course-faq-wrapper'));
        item.tween = gsap.fromTo(split.chars, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: sharedFaq ? 1.1 : 1.25, ease: 'power3.out',
          stagger: { each: sharedFaq ? 0.04 : 0.05, from: 'start' },
          onComplete: () => restore(element),
        });
      } catch {
        if (active.has(element)) restore(element);
        else split?.revert();
      }
    };

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        const isHomepageHeading = element.closest('.landing-page') && !element.closest('.course-faq-wrapper');
        if ((isHomepageHeading && OWNED_HEADINGS.has(element.id)) || element.id === 'active-calculator-title' || element.closest('[aria-hidden="true"], [role="dialog"], .curriculum-dialog') || element.querySelector('.split-text')) return;
        // Ignore h3 card titles; only a section's named h3 is a main heading.
        if (element.tagName === 'H3' && element.closest('section')?.getAttribute('aria-labelledby') !== element.id) return;
        observer.observe(element);
      });
    };

    const start = () => {
      document.documentElement.classList.toggle('home-copy-enter', !preference.matches);
      if (started || preference.matches || !('IntersectionObserver' in window)) return;
      started = true;
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          animate(target);
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });
      scan();
      mutations = new MutationObserver((records) => {
        if (!records.some((record) => Array.from(record.addedNodes).some((node) => node.nodeType === 1 && (node.matches(SELECTOR) || node.querySelector(SELECTOR))))) return;
        cancelAnimationFrame(scanFrame);
        scanFrame = requestAnimationFrame(scan);
      });
      mutations.observe(document.body, { childList: true, subtree: true });
    };

    const onPreference = () => {
      if (preference.matches) {
        observer?.disconnect();
        mutations?.disconnect();
        cancelAnimationFrame(scanFrame);
        started = false;
        seen = new WeakSet();
        active.forEach((_, element) => restore(element));
        document.documentElement.classList.remove('home-copy-enter');
      } else if (!started) start();
    };
    const onInteraction = (event) => {
      if (!event.target.closest?.('button, a, input, select, textarea')) return;
      const section = event.target.closest('section');
      if (section) active.forEach((_, element) => { if (section.contains(element)) restore(element); });
    };

    if (window.__SMISHA_LOADER_COMPLETE__ || !document.querySelector('.smisha-loader')) start();
    window.addEventListener('smisha-loader-complete', start);
    preference.addEventListener('change', onPreference);
    document.addEventListener('pointerdown', onInteraction, true);
    document.addEventListener('keydown', onInteraction, true);
    return () => {
      observer?.disconnect();
      mutations?.disconnect();
      cancelAnimationFrame(scanFrame);
      active.forEach((_, element) => restore(element));
      window.removeEventListener('smisha-loader-complete', start);
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('pointerdown', onInteraction, true);
      document.removeEventListener('keydown', onInteraction, true);
      document.documentElement.classList.remove('home-copy-enter');
    };
  }, []);
  return null;
}
