const symbols = {
  sip:<><path d="M7 39V10M7 39h34M12 31l8-8 6 4 12-14"/><path className="calc-icon-accent" d="M33 13h5v5"/></>,
  lumpsum:<><ellipse className="calc-icon-accent" cx="24" cy="13" rx="13" ry="5"/><path d="M11 13v7c0 3 6 5 13 5s13-2 13-5v-7M11 20v7c0 3 6 5 13 5s13-2 13-5v-7M11 27v7c0 3 6 5 13 5s13-2 13-5v-7"/></>,
  compound:<><path d="M7 38h34M10 34V26h7v8M21 34V21h7v13M32 34V14h7v20"/><path className="calc-icon-accent" d="m10 20 10-6 8 3 11-10m-6 0h6v6"/></>,
  simple:<><circle className="calc-icon-accent" cx="15" cy="14" r="5"/><circle cx="33" cy="34" r="5"/><path d="M12 37 36 11"/></>,
  goalSip:<><circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="11"/><circle className="calc-icon-accent" cx="24" cy="24" r="4"/><path d="M25 23 39 9m-5 0h5v5"/></>,
  retirement:<><path d="M7 25c2-11 9-17 17-17s15 6 17 17c-5-3-9-3-13 0-3-3-7-3-10 0-4-3-7-3-11 0Z"/><path className="calc-icon-accent" d="M24 8v28c0 5 7 5 7 0"/></>,
  emi:<><path d="m6 23 18-15 18 15M11 20v20h26V20M20 40V28h8v12"/><path className="calc-icon-accent" d="M31 12V8h5v8"/></>,
  eligibility:<><path d="M5 32h9l6 4h10l12-8c2-2 0-5-3-4l-9 4H20M5 38h10l5 3h11l12-8"/><path className="calc-icon-accent" d="M27 8v13m5-11c-2-3-9-3-9 1 0 4 9 2 9 6 0 4-7 4-10 1"/></>,
  inflation:<><path d="M13 29V12a5 5 0 0 1 10 0v17a8 8 0 1 1-10 0ZM18 17v17"/><path className="calc-icon-accent" d="M31 35V10m-5 5 5-5 5 5"/></>,
  cagr:<><path d="M7 39h34M9 33l9-9 7 4L40 11m-7 0h7v7"/><path className="calc-icon-accent" d="M12 38v-5m8 5v-9m8 9V27m8 11V20"/></>,
  fd:<><path d="m6 17 18-9 18 9v3H6v-3ZM9 39h30M7 43h34M11 20v17m8-17v17m10-17v17m8-17v17"/><path className="calc-icon-accent" d="M21 14h6"/></>,
  rd:<><path d="M12 20c1-5 5-8 12-8 9 0 15 5 15 12 0 5-3 8-6 10v5h-5l-2-4h-7l-2 4h-5v-6c-3-2-5-5-5-9h5Z"/><path d="M15 14 13 9l7 3M35 19h1"/><path className="calc-icon-accent" d="M19 17h10"/></>,
  ppf:<><path className="calc-icon-accent" d="M24 6 39 12v10c0 9-6 15-15 20C15 37 9 31 9 22V12Z"/><path d="m17 24 5 5 9-11"/></>,
  nps:<><circle cx="24" cy="11" r="5"/><path d="M20 21 15 31m5-10 4-3 5 4 3 9m-8-9v17m-4-8-3 9m12-9 3 9"/><path className="calc-icon-accent" d="M36 25v16"/></>,
  swp:<><rect x="7" y="12" width="34" height="27" rx="4"/><path d="M7 18h34M29 26h12v7H29a3.5 3.5 0 0 1 0-7Z"/><circle className="calc-icon-accent" cx="31" cy="29.5" r="1"/></>,
  bundle:<><path className="calc-icon-accent" d="m24 7 17 9-17 9-17-9Z"/><path d="m7 23 17 9 17-9M7 30l17 9 17-9"/></>,
};
export default function CalculatorIcon({ id, className = '' }) {
  return <svg className={'calculator-line-icon ' + className} viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">{symbols[id] || symbols.bundle}</svg>;
}
