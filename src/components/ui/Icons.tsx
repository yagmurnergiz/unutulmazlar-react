/** Authored icon set: 1.25px strokes on a 24 grid, round caps. */

export function DiscIcon(props: React.SVGProps<SVGSVGElement> & { "data-spinning"?: string }) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.4" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.75" />
      <circle cx="12" cy="12" r="3.4" fill="currentColor" fillOpacity="0.9" />
      <circle cx="12" cy="12" r="0.9" fill="#080808" />
      <path d="M16.4 5.6a8.4 8.4 0 0 1 2.3 3" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.75" strokeLinecap="round" />
    </svg>
  );
}

export function NeedleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10" cy="13" r="8.4" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="10" cy="13" r="1.4" fill="currentColor" />
      <path d="M20.5 2.5v6.5l-5 6.2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20.5" cy="2.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
