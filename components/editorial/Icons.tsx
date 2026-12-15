/* Shared line icons. One stroke weight and one cap style, so every arrow matches. */

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function ArrowRight({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3.5 12h16" />
      <path d="M13.5 5.5 20 12l-6.5 6.5" />
    </svg>
  );
}

export function ArrowLeft({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M20.5 12h-16" />
      <path d="M10.5 5.5 4 12l6.5 6.5" />
    </svg>
  );
}

export function ArrowDown({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3.5v16" />
      <path d="M5.5 13 12 19.5 18.5 13" />
    </svg>
  );
}

export function ArrowUpRight({ className = "size-4" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 18 18 6" />
      <path d="M8 6h10v10" />
    </svg>
  );
}
