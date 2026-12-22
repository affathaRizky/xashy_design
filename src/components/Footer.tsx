"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, RotateCcw } from "lucide-react";
import BrandMark from "./BrandMark";
import { STUDIO } from "@/lib/studio-data";

export default function Footer() {
  const handleReplaySplash = () => {
    window.dispatchEvent(new CustomEvent("xashy:replay-splash"));
  };

  return (
    <footer className="relative bg-[#09090b] border-t border-hairline overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-hairline">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <BrandMark className="w-8 h-8 text-bone transition-transform duration-500 group-hover:rotate-90" />
              <span className="font-display font-extrabold text-xl tracking-[-0.03em] text-bone">
                XASHY<span className="text-stone">DESIGN</span>
                <span className="text-vermilion">.</span>
              </span>
            </Link>
            <p className="text-stone text-sm sm:text-base max-w-sm leading-relaxed">
              {STUDIO.tagline} Studio kreatif untuk kebutuhan overlay livestream,
              karakter animasi, logo, sosial media, dan CV profesional.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="/redirect/instagram"
                prefetch={false}
                aria-label="Instagram XashyDesign"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline bg-obsidian-card text-xs font-medium text-stone hover:text-bone hover:border-hairline-strong transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/redirect/tiktok"
                prefetch={false}
                aria-label="TikTok XashyDesign"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-hairline bg-obsidian-card text-xs font-medium text-stone hover:text-bone hover:border-hairline-strong transition-colors"
              >
                <span>TikTok</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-xs tracking-[0.2em] text-ash uppercase">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/#home" },
                { label: "Layanan", href: "/#services" },
                { label: "Alur Kerja", href: "/#workflow" },
                { label: "Pricelist", href: "/pricelist" },
                { label: "Kontak", href: "/#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-stone hover:text-bone transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Info Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-mono-tech text-xs tracking-[0.2em] text-ash uppercase">
              Studio Info
            </h3>
            <ul className="space-y-3 text-sm text-stone">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-vermilion shrink-0" />
                <span>{STUDIO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-vermilion shrink-0" />
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="hover:text-bone transition-colors"
                >
                  {STUDIO.email}
                </a>
              </li>
            </ul>
            <p className="font-mono-tech text-xs text-ash pt-1">
              {STUDIO.hoursLabel}
            </p>
          </div>
        </div>

        {/* Bottom Legal & Replay Intro */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 text-xs text-ash">
          <div className="flex flex-wrap items-center gap-4">
            <p>&copy; 2026 {STUDIO.name}. All rights reserved.</p>
            <button
              id="footer-replay-splash"
              type="button"
              onClick={handleReplaySplash}
              className="inline-flex items-center gap-1.5 text-stone hover:text-vermilion transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Putar Intro</span>
            </button>
          </div>

          <a
            href={STUDIO.creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone hover:text-bone transition-colors"
          >
            {STUDIO.creditLabel}
          </a>
        </div>
      </div>

      {/* Oversized Architectural Wordmark */}
      <div className="pointer-events-none select-none overflow-hidden px-2 -mb-4 sm:-mb-7">
        <p className="font-display font-extrabold text-[clamp(3.6rem,15.5vw,14rem)] tracking-[-0.05em] leading-[0.82] text-bone/[0.03] text-center whitespace-nowrap">
          XASHYDESIGN
        </p>
      </div>
    </footer>
  );
}