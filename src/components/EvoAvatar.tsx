export function EvoAvatar({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground ${small ? "h-8 w-8" : "h-12 w-12"}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        className={small ? "h-6 w-6" : "h-9 w-9"}
        fill="none"
      >
        <path
          d="M20 5v4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="4" r="2" fill="currentColor" />
        <rect
          x="8"
          y="11"
          width="24"
          height="21"
          rx="9"
          fill="white"
          fillOpacity=".96"
        />
        <circle cx="15.5" cy="20" r="2" fill="var(--primary)" />
        <circle cx="24.5" cy="20" r="2" fill="var(--primary)" />
        <path
          d="M15.5 25c1.2 1.4 2.7 2 4.5 2s3.3-.6 4.5-2"
          stroke="var(--primary)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
