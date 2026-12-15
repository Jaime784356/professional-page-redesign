export function RaizMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="32" cy="32" r="29" strokeWidth="1.2" />
      <g strokeWidth="2" strokeLinecap="round">
        <path d="M32 13v38" />
        <path d="M21 20c0 8 5 11 11 11s11-3 11-11" />
        <path d="M32 37c-6 0-10 4-11 10M32 37c6 0 10 4 11 10" />
      </g>
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 1l1.8 8.2L22 12l-8.2 2.8L12 23l-1.8-8.2L2 12l8.2-2.8z" />
    </svg>
  );
}
