import './globals.css';
import './hero-refresh.css';
import './home-palette-generated.css';
import './home-headings.css';
import './home-palette.css';
import './sattva-hero.css';
import '../components/BullReviewHero.css';
import '../components/SmishaLoader.css';
import './global-site.css';
import './course-detail-review.css';
import './market-cta.css';
import './home-mobile-reference.css';
import './section-heading-motion.css';
import './home-viewport.css';
import SectionHeadingMotion from '../components/SectionHeadingMotion';
import MediaLifecycle from '../components/MediaLifecycle';
import ClientNavigation from '../components/ClientNavigation';
import LeadCapture from '../components/LeadCapture';
import SmishaLoader from '../components/SmishaLoader';
import MetaPixelNavigation from '../components/MetaPixelNavigation';

export const metadata = {
  title: 'Smisha Share Market Classes',
  description: 'Practical stock market education, mentorship, and live market training.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '2389753051771497');
          fbq('track', 'PageView');
        ` }} />
        <style>{`html{scrollbar-gutter:stable}:where(.smisha-loader){position:fixed;inset:0;z-index:2147483000;overflow:hidden;background:#0a2e2e;animation:smisha-critical-exit .3s ease 6s forwards}:where(.smisha-loader)>*{visibility:hidden}@keyframes smisha-critical-exit{to{opacity:0;visibility:hidden}}`}</style>
        <script src="/offer-clock.js" async />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://maps.google.com" />
        <link rel="preconnect" href="https://www.google.com" />
        <link href="https://fonts.googleapis.com/css2?family=Allura&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Great+Vibes&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />
      </head>
      <body><noscript><img height="1" width="1" style={{ display: 'none' }} src="https://www.facebook.com/tr?id=2389753051771497&amp;ev=PageView&amp;noscript=1" alt="" /></noscript><MetaPixelNavigation /><SmishaLoader /><ClientNavigation /><MediaLifecycle /><SectionHeadingMotion />{children}<LeadCapture /></body>
    </html>
  );
}
