'use client';
import { useState } from 'react';
import './HomeLocation.css';

const place = 'https://www.google.com/maps/place/Smisha+Share+Market+Institute/@18.5564578,73.955024,17z/data=!4m17!1m8!3m7!1s0x5a37ca71a18dde9:0xc556b3a904271aa5!2sSmisha+Share+Market+Institute!8m2!3d18.5564578!4d73.955024!10e1!16s%2Fg%2F11y8hmg8wh!3m7!1s0x5a37ca71a18dde9:0xc556b3a904271aa5!8m2!3d18.5564578!4d73.955024!9m1!1b1!16s%2Fg%2F11y8hmg8wh?entry=ttu';
const directions = 'https://www.google.com/maps/dir/?api=1&destination=Smisha+Share+Market+Institute%2C+Kharadi%2C+Pune';
const instagram = 'https://www.instagram.com/smisha_share_market?stkn=c2ltZjM4NHI0NWtl';
const topics = [['technical analysis',3],['demat account',3],['demonstrations',3],['risk management',4],['IPO',2],['useful concepts',2],['simple explanation',2],['the platform',2],['class',2],['concepts',6]];
const features = [
  ['Accessibility', 'Assistive hearing loop', 'Wheelchair-accessible car park', 'Wheelchair-accessible entrance', 'Wheelchair-accessible seating', 'Wheelchair-accessible toilet'],
  ['Service options', 'Online classes', 'On-site services'],
  ['Amenities', 'Gender-neutral toilets'],
  ['Crowd', 'LGBTQ+ friendly'],
  ['Planning', 'Appointment required'],
  ['Parking', 'Free parking lot', 'Free street parking', 'On-site parking', 'Paid street parking'],
];
function External({ href, children, ...props }) { return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>; }

export default function HomeLocation() {
  const [tab, setTab] = useState('Overview');
  return <section className="home-location-redesign" aria-label="Visit Smisha Share Market Institute">
    <div className="home-location-stage">
      <iframe className="home-location-map" src="https://maps.google.com/maps?q=Smisha%20Share%20Market%20Institute%2C%20Kharadi%2C%20Pune&t=k&z=18&output=embed" title="Smisha Share Market Institute location on Google Maps" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <div className="home-location-panel">
        <div className="home-location-scroll">
          <External className="home-location-photo" href={place} aria-label="View Smisha Share Market Institute on Google Maps"><img src="/assets/smisha-classroom-map.webp" alt="Smisha Share Market classroom illustration" loading="lazy" /></External>
          <div className="home-location-info">
            <h3>Smisha Share Market Institute</h3>
            <p className="home-location-hindi">स्मिशा शेयर मार्केट इंस्टिट्यूट</p>
            <External className="home-location-rating" href={place} aria-label="See Smisha Share Market Institute reviews on Google Maps"><strong>5.0</strong> <span aria-hidden="true">★★★★★</span> <small>(45 reviews)</small></External>
            <p className="home-location-category">Training center <span aria-label="Wheelchair accessible">♿</span></p>
          </div>
          <div className="home-location-tabs" role="tablist" aria-label="Institute information">{['Overview','Reviews','About'].map(name=><button key={name} type="button" role="tab" aria-selected={tab===name} onClick={()=>setTab(name)}>{name}</button>)}</div>
          {tab==='Overview' && <div role="tabpanel">
            <div className="home-location-actions">
              <External href={directions} className="home-location-action"><span><i className="fa-solid fa-diamond-turn-right" aria-hidden="true" /></span>Directions</External>
              <span className="home-location-action is-static"><span><i className="fa-regular fa-bookmark" aria-hidden="true" /></span>Save</span>
              <span className="home-location-action is-static"><span><i className="fa-solid fa-location-crosshairs" aria-hidden="true" /></span>Nearby</span>
              <span className="home-location-action is-static"><span><i className="fa-solid fa-mobile-screen" aria-hidden="true" /></span>Send to<br /> phone</span>
              <External href="https://smishasharemarket.com" className="home-location-action"><span><i className="fa-solid fa-share-nodes" aria-hidden="true" /></span>Share</External>
            </div>
            <div className="home-location-details">
              <External href={directions}><i className="fa-solid fa-location-dot" aria-hidden="true" /><span>Office No 415, Gera Imperium Alpha, below 7A Restaurant, Vitthal Nagar, Kharadi, Pune, Maharashtra 411014</span></External>
              <External href={place}><i className="fa-regular fa-clock" aria-hidden="true" /><span>Check opening hours on Google Maps</span></External>
              <External href="https://t.me/smishasharemarket"><i className="fa-brands fa-telegram" aria-hidden="true" /><span>Telegram</span></External>
              <External href={instagram}><i className="fa-brands fa-instagram" aria-hidden="true" /><span>Instagram</span></External>
              <External href="https://smishasharemarket.com"><i className="fa-solid fa-globe" aria-hidden="true" /><span>smishasharemarket.com</span></External>
              <a href="tel:+917420009339"><i className="fa-solid fa-phone" aria-hidden="true" /><span>074200 09339</span></a>
              <External href={place}><i className="fa-solid fa-location-dot" aria-hidden="true" /><span>HX44+H2 Pune, Maharashtra</span></External>
            </div>
          </div>}
          {tab==='Reviews' && <div className="home-location-reviews" role="tabpanel">
            <div className="home-location-review-summary"><div><strong>5.0</strong><div className="home-location-stars">★★★★★</div><small>45 reviews</small></div><p>See learner experiences and the latest reviews on Google Maps.</p></div>
            <External href={place} className="home-location-review-preview"><strong>Abhishek Goswami</strong><span aria-label="5 stars">★★★★★</span><p>The teaching style was great, would highly recommend.</p></External>
            <External className="home-location-review-link" href={place}>Read Google reviews <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /></External>
            <div className="home-location-topics">{topics.map(([label,count])=><External href={place} key={label}>{label} <small>{count}</small></External>)}</div>
          </div>}
          {tab==='About' && <div className="home-location-about" role="tabpanel">{features.map(([title,...items])=><div key={title}><h3>{title}</h3><ul>{items.map(item=><li key={item}>✓ {item}</li>)}</ul></div>)}<External href={place} className="home-location-review-link">View details on Google Maps ↗</External></div>}
        </div>
      </div>
      <External href={place} className="home-location-open-map">Open in Google Maps <span aria-hidden="true">↗</span></External>
    </div>
  </section>;
}
