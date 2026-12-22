const ITEMS = [
  "Overlay Live Stream",
  "Karakter Animasi",
  "Desain Logo",
  "Social Media Design",
  "Stream Branding",
  "Desain CV",
  "Overlay Photo",
];

export default function Marquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative py-5 border-y border-hairline bg-obsidian-soft overflow-hidden select-none"
    >
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span className="font-display font-bold text-sm sm:text-base tracking-[0.06em] uppercase text-bone/80 px-6">
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
          </div>
        ))}
      </div>
    </div>
  );
}
