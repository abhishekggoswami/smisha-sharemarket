export default function HeroAccent() {
  return <><span className="page-hero-sunlight" aria-hidden="true"><span /></span><svg className="page-hero-accent" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="inner-hero-sweep" x1="0" y1="0" x2="1" y2=".2">
        <stop stopColor="#d6b968" stopOpacity=".24"/><stop offset=".48" stopColor="#e8d6aa" stopOpacity=".15"/><stop offset="1" stopColor="#faf8f3" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="inner-hero-line" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#d5b561" stopOpacity=".42"/><stop offset=".65" stopColor="#e5d5a8" stopOpacity=".24"/><stop offset="1" stopColor="#eadfbe" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M0 8 C235 115 442 150 715 132 C835 124 918 108 1000 90 L1000 160 H0Z" fill="url(#inner-hero-sweep)"/>
    <path d="M0 8 C235 115 442 150 715 132 C835 124 918 108 1000 90" fill="none" stroke="url(#inner-hero-line)" strokeWidth="1.2"/>
    <path d="M0 19 C235 126 445 156 715 140 C840 131 920 116 1000 98" fill="none" stroke="url(#inner-hero-line)" strokeWidth=".65" opacity=".45"/>
  </svg></>;
}
