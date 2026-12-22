"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { STUDIO, buildWhatsAppUrl, openExternalSafe } from "@/lib/studio-data";

const NAV_LINKS = [
  { num: "01", label: "Home", href: "/#home" },
  { num: "02", label: "Layanan", href: "/#services" },
  { num: "03", label: "Pricelist", href: "/pricelist" },
  { num: "04", label: "Kontak", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 px-4 sm:px-6"
            : "py-5 px-4 sm:px-8"
        }`}
      >
        <nav
          aria-label="Navigasi utama"
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 rounded-full ${
            scrolled
              ? "px-4 sm:px-6 py-2.5 bg-obsidian/95 backdrop-blur-2xl border border-hairline-strong/60 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)]"
              : "px-1 py-1 bg-transparent border border-transparent"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            id="nav-brand-logo"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <BrandMark className="w-8 h-8 text-bone transition-transform duration-500 group-hover:rotate-90" />
            <span className="font-display font-extrabold text-base sm:text-lg tracking-[-0.03em] text-bone">
              XASHY<span className="text-stone group-hover:text-bone transition-colors">DESIGN</span>
              <span className="text-vermilion">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-bone/[0.03] border border-hairline px-2 py-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-sm font-medium text-stone hover:text-bone hover:bg-bone/[0.07] rounded-full transition-all duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              id="nav-order-cta"
              type="button"
              onClick={(e) => openExternalSafe(buildWhatsAppUrl(), e)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold btn-ivory cursor-pointer"
            >
              <span>Mulai Order</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              id="nav-mobile-toggle"
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-hairline bg-obsidian-card/80 text-bone hover:border-hairline-strong transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Editorial Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-obsidian transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="studio-ambient absolute inset-0 pointer-events-none" />
        <div className="relative z-10 flex flex-col justify-between h-full px-6 pt-28 pb-10">
          <div className="flex flex-col divide-y divide-hairline border-y border-hairline">
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`group flex items-baseline justify-between py-5 transition-all duration-500 ${
                  isOpen ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
                style={{ transitionDelay: isOpen ? `${idx * 65 + 80}ms` : "0ms" }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-tech text-xs text-vermilion">
                    {link.num}
                  </span>
                  <span className="font-display font-bold text-3xl tracking-[-0.03em] text-bone group-hover:text-vermilion transition-colors">
                    {link.label}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 text-ash group-hover:text-vermilion transition-colors" />
              </Link>
            ))}
          </div>

          <div className="space-y-5">
            <button
              type="button"
              onClick={(e) => {
                setIsOpen(false);
                openExternalSafe(buildWhatsAppUrl(), e);
              }}
              className="w-full py-4 rounded-full font-display font-bold text-base btn-primary flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Chat via WhatsApp</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-between text-xs font-mono-tech text-stone">
              <span>{STUDIO.location}</span>
              <span>{STUDIO.instagramHandle}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}