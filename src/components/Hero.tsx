"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderOpen, Star } from "lucide-react";
import { SHOWCASE_ITEMS, STUDIO, openExternalSafe } from "@/lib/studio-data";
import ShowcaseCarousel from "./ShowcaseCarousel";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden bg-obsidian"
    >
      {/* Subtle warm editorial lighting */}
      <div className="studio-ambient absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 flex-1 flex flex-col justify-center">
        {/* Top Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-hairline text-xs font-mono-tech uppercase tracking-[0.18em] text-stone hero-fade">
          <div className="flex items-center gap-3">
            <span>{STUDIO.location}</span>
            <span className="text-ash">/</span>
            <span>Creative Design Studio</span>
          </div>
          <div className="flex items-center gap-2 text-bone/90">
            <span className="relative flex w-2 h-2">
              <span className="w-2 h-2 rounded-full bg-ice status-ring text-ice" />
            </span>
            <span>Open for Commission</span>
          </div>
        </div>

        {/* Monumental Split Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pt-10 sm:pt-14 pb-12 sm:pb-16">
          <div className="lg:col-span-8 min-w-0">
            <h1 className="font-display font-extrabold text-[clamp(2.7rem,7.8vw,6.4rem)] leading-[0.9] tracking-[-0.035em] text-bone select-none">
              <span className="block overflow-hidden pb-1 pr-2">
                <span className="block hero-rise text-chrome" style={{ animationDelay: "0.08s" }}>
                  XASHY
                </span>
              </span>
              <span className="block overflow-hidden pb-1 pr-2">
                <span
                  className="block hero-rise whitespace-nowrap"
                  style={{ animationDelay: "0.18s" }}
                >
                  <span className="text-stone/95">DESIGN</span>
                  <span className="text-ice ml-0.5">.</span>
                </span>
              </span>
            </h1>
          </div>

          <div
            className="lg:col-span-4 space-y-6 lg:pb-3 hero-fade"
            style={{ animationDelay: "0.28s" }}
          >
            <p className="font-display text-lg sm:text-xl font-semibold text-bone tracking-[-0.02em]">
              {STUDIO.tagline}
            </p>
            <p className="text-sm sm:text-base text-stone leading-relaxed">
              Visual modern untuk streamer, kreator, dan brand yang ingin tampil
              beda—mulai dari overlay livestream, karakter animasi, logo, hingga
              desain sosial media.
            </p>

            {/* Primary & Secondary Action Cluster */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                id="hero-pricelist-btn"
                href="/pricelist"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold btn-primary"
              >
                <span>Lihat Pricelist</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                id="hero-catalog-btn"
                type="button"
                onClick={(e) => openExternalSafe(STUDIO.catalogUrl, e)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium btn-ghost cursor-pointer"
              >
                <FolderOpen className="w-4 h-4 text-ice" />
                <span>Katalog</span>
              </button>
            </div>

            <div className="pt-1">
              <button
                id="hero-testimonials-btn"
                type="button"
                onClick={(e) => openExternalSafe(STUDIO.testimonialsUrl, e)}
                className="group inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-stone hover:text-bone transition-colors cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 text-ice fill-ice" />
                <span>Lihat Testimoni Klien</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Visual Artwork Showcase Strip */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 hero-fade"
          style={{ animationDelay: "0.38s" }}
        >
          {SHOWCASE_ITEMS.map((item, idx) => (
            <article
              key={item.index}
              id={`showcase-card-${item.index}`}
              className="group surface-card surface-card-hover rounded-2xl overflow-hidden flex flex-col"
            >
              {item.images && item.images.length > 1 ? (
                <ShowcaseCarousel
                  images={item.images}
                  alt={item.alt}
                  href={item.href}
                  indexLabel={item.index}
                  priority={idx === 0}
                />
              ) : (
                <Link
                  href={item.href}
                  className="block relative aspect-[4/3] w-full overflow-hidden bg-obsidian-soft"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] tracking-[0.18em] text-bone/90 bg-obsidian/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-bone/15">
                      {item.index}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-obsidian/70 backdrop-blur-md border border-bone/15 flex items-center justify-center text-bone group-hover:bg-ice group-hover:text-obsidian group-hover:border-ice transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              )}

              <Link
                href={item.href}
                className="px-5 py-4 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-ash">
                    {item.category}
                  </p>
                  <h2 className="font-display font-bold text-lg text-bone tracking-[-0.02em] mt-0.5 group-hover:text-ice transition-colors">
                    {item.title}
                  </h2>
                </div>
                <span className="text-xs font-medium text-stone group-hover:text-bone transition-colors shrink-0">
                  Cek harga
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}