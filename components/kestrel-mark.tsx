export function KestrelMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="6" className="fill-ink" />
      <path
        d="M16 5.5 26.5 25.2 16 19.6 5.5 25.2Z"
        className="fill-rust"
      />
    </svg>
  );
}
