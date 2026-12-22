interface BrandMarkProps {
  className?: string;
  accentColor?: string;
}

export default function BrandMark({
  className = "w-7 h-7",
  accentColor = "#ff4d1c",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="8"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <path
        d="M12 12L28 28"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M28 12L12 28"
        stroke={accentColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="2.2" fill="#0c0c0e" />
    </svg>
  );
}
