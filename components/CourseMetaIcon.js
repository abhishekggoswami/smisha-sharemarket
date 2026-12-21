const artwork = {
  modules: <>
    <path className="course-icon-accent" d="M24 5 42 15 24 25 6 15Z" />
    <path d="M6 23l18 10 18-10M6 31l18 10 18-10" />
  </>,
  classes: <>
    <rect className="course-icon-accent" x="7" y="7" width="34" height="26" rx="2.5" />
    <path d="M24 33v9m-8 0h16M12 12h24M16 25l6-6 5 3 6-6" />
    <path className="course-icon-trace" pathLength="1" d="m16 25 6-6 5 3 6-6" />
  </>,
  level: <>
    <path d="M6 41h37M9 40V29h7v11M20 40V22h7v18" />
    <path className="course-icon-accent course-icon-bar" d="M31 12h7v28h-7Z" />
    <path className="course-icon-trace" pathLength="1" d="m9 24 11-7 8 1L39 8m-5 0h5v5" />
  </>,
};

export default function CourseMetaIcon({ kind }) {
  return <svg className={`course-meta-icon course-meta-icon--${kind}`} viewBox="0 0 48 48" aria-hidden="true" focusable="false">{artwork[kind]}</svg>;
}
