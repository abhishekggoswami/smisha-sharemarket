// Shared vector arrows, independent of platform emoji and icon fonts.
const paths = {
  right: 'M3.5 12h16M13.5 6l6 6-6 6',
  diagonal: 'M5.5 18.5l13-13m-9 0h9v9',
  turn: 'M14 5a7 7 0 1 0-3 13.3h9m-4.5-4.5 4.5 4.5-4.5 4.5',
  rays: 'M4 9 21 4M5 15l15 2',
};

export default function UiArrow({ direction = 'right', className = '' }) {
  return <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={paths[direction]} /></svg>;
}

// The home page also renders its FAQ in the static first-paint markup.
export function arrowMarkup(direction, className = '') {
  return `<svg class="${className}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[direction]}"/></svg>`;
}
