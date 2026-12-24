"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

type ShowcaseCarouselProps = {
  images: string[];
  alt: string;
  href: string;
  indexLabel: string;
  priority?: boolean;
};

export default function ShowcaseCarousel({
  images,
  alt,
  href,
  indexLabel,
  priority = false,
}: ShowcaseCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = images.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);
  const goNext = () => setActive((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setPaused(false);

    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian-soft"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label={alt}
    >
      {/* Clickable Slide Track */}
      <Link
        href={href}
        aria-label={`Lihat harga — ${alt}`}
        className="block relative w-full h-full overflow-hidden"
      >
        <div
          className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {images.map((src, idx) => (
            <div key={src} className="relative w-full h-full shrink-0 overflow-hidden bg-[#0c1014]">
              {/* Subtle color-matched blurred backdrop so 1:1 artwork fills 4:3 cleanly */}
              <Image
                src={src}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover scale-110 blur-xl opacity-45"
              />
              {/* Crisp uncropped overlay artwork */}
              <Image
                src={src}
                alt={`${alt} (${idx + 1} dari ${total})`}
                fill
                priority={priority && idx === 0}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain p-1 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {/* Bottom gradient solely for dot contrast */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent" />
      </Link>

      {/* Top Overlay Badges */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-bone/95 bg-obsidian/75 backdrop-blur-md px-2.5 py-1 rounded-full border border-bone/15">
            {indexLabel}
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.12em] text-ice bg-obsidian/75 backdrop-blur-md px-2 py-1 rounded-full border border-ice/25 tabular-nums">
            {active + 1}/{total}
          </span>
        </div>

        <Link
          href={href}
          aria-label="Lihat detail layanan"
          className="pointer-events-auto w-8 h-8 rounded-full bg-obsidian/75 backdrop-blur-md border border-bone/15 flex items-center justify-center text-bone hover:bg-ice hover:text-obsidian hover:border-ice group-hover:bg-ice group-hover:text-obsidian group-hover:border-ice transition-colors duration-300"
        >
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Gambar sebelumnya"
        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian/70 hover:bg-ice hover:text-obsidian border border-bone/20 hover:border-ice backdrop-blur-md text-bone flex items-center justify-center transition-all duration-200 cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Gambar berikutnya"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-obsidian/70 hover:bg-ice hover:text-obsidian border border-bone/20 hover:border-ice backdrop-blur-md text-bone flex items-center justify-center transition-all duration-200 cursor-pointer opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Pagination Dots */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-obsidian/60 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-bone/10"
        role="tablist"
        aria-label="Pilih gambar overlay"
      >
        {images.map((src, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Tampilkan gambar ${idx + 1}`}
              onClick={() => setActive(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-5 bg-ice"
                  : "w-1.5 bg-bone/45 hover:bg-bone/80"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
