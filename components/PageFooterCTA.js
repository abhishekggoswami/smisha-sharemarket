'use client';
import { usePathname } from 'next/navigation';
import FinalDemoForm from './FinalDemoForm';

export default function PageFooterCTA() {
  const pathname = usePathname() || '/';
  if (pathname === '/' || /^\/courses\/[^/]+/.test(pathname)) return null;
  const page = pathname.split('/').filter(Boolean)[0];
  const themes = ['about', 'courses', 'workshops', 'library', 'calculators', 'contact'];
  const illustration = themes.includes(page) ? page : 'contact';
  return <div className="landing-page page-footer-cta">
    <div className="page-shell cta-faq-background">
      <section className="final-demo-cta" aria-labelledby="final-demo-title">
        <div className="final-demo-art" aria-hidden="true">
          <span className="final-demo-art-circle final-demo-art-circle-left" />
          <span className="final-demo-art-circle final-demo-art-circle-right" />
          <span className="page-cta-art-crop page-cta-art-crop--left"><img className="page-cta-artwork" src={'/assets/page-cta/' + illustration + '.webp'} alt="" loading="lazy" decoding="async" /></span>
          <span className="page-cta-art-crop page-cta-art-crop--right"><img className="page-cta-artwork" src={'/assets/page-cta/' + illustration + '.webp'} alt="" loading="lazy" decoding="async" /></span>
        </div>
        <div className="final-demo-content-slot"><FinalDemoForm /></div>
      </section>
    </div>
  </div>;
}
