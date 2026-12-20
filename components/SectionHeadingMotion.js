'use client';

import { useEffect } from 'react';

// One observer covers section headings across both React pages and home-page islands.
export default function SectionHeadingMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    let mutations;
    let frame = 0;
    let index = 0;
    const tracked = new Set();
    const selector = 'main section h2, .landing-page section h2';
    const clean = () => {
      observer?.disconnect();
      mutations?.disconnect();
      cancelAnimationFrame(frame);
      document.querySelectorAll('.section-heading-pending, .section-heading-reveal').forEach(el => {
        el.classList.remove('section-heading-pending', 'section-heading-reveal');
        el.removeAttribute('data-heading-motion');
      });
      tracked.clear();
      document.documentElement.classList.remove('home-copy-enter');
    };
    const begin = () => {
      clean();
      if (preference.matches || !('IntersectionObserver' in window)) return;
      const runHomeIntro = () => {
        document.documentElement.classList.add('home-copy-enter');
      };
      if (window.__SMISHA_LOADER_COMPLETE__ || !document.querySelector('.smisha-loader')) runHomeIntro();
      observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('section-heading-pending');
        target.classList.add('section-heading-reveal');
        observer.unobserve(target);
      }), { threshold: 0.12, rootMargin: '0px 0px -3% 0px' });
      const scan = () => {
        document.querySelectorAll(selector).forEach(el => {
          if (tracked.has(el)) return;
          tracked.add(el);
          if (el.closest('[role="dialog"], [aria-hidden="true"], .home-reveal-pending, .home-reveal-visible, .curriculum-dialog, .course-detail-hero, .bull-review-hero')) return;
          const rect = el.getBoundingClientRect();
          // Never hide content that is initially visible, above the viewport, or not laid out.
          if (!rect.width || !rect.height || rect.top < window.innerHeight + 25) return;
          if (getComputedStyle(el).animationName !== 'none') return;
          el.dataset.headingMotion = ['rise', 'left', 'right', 'soft'][index++ % 4];
          el.classList.add('section-heading-pending');
          observer.observe(el);
        });
      };
      scan();
      mutations = new MutationObserver(records => {
        if (!records.some(record => Array.from(record.addedNodes).some(node => node.nodeType === 1 && (node.matches(selector) || node.querySelector(selector))))) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => { scan(); if (window.__SMISHA_LOADER_COMPLETE__) runHomeIntro(); });
      });
      mutations.observe(document.body, { childList: true, subtree: true });
    };
    const loaderComplete = () => {
      if (!preference.matches) document.documentElement.classList.add('home-copy-enter');
    };
    window.addEventListener('smisha-loader-complete', loaderComplete);
    preference.addEventListener('change', begin);
    begin();
    return () => { window.removeEventListener('smisha-loader-complete', loaderComplete); preference.removeEventListener('change', begin); clean(); };
  }, []);
  return null;
}
