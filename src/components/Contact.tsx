"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Clock,
  MessageCircle,
  Music2,
} from "lucide-react";
import { STUDIO, buildWhatsAppUrl, openExternalSafe } from "@/lib/studio-data";

function InstagramGlyph({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function getWibOpenStatus(): boolean | null {
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "numeric",
      hour12: false,
    });
    const hour = Number(formatter.format(new Date()));
    return hour >= 9 && hour < 20;
  } catch {
    return null;
  }
}

export default function Contact() {
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsOpenNow(getWibOpenStatus());
    const raf = requestAnimationFrame(update);
    const interval = setInterval(update, 60_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-obsidian border-t border-hairline overflow-hidden"
    >
      <div className="studio-ambient absolute inset-0 pointer-events-none opacity-80" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Big Editorial Call To Action */}
        <div className="surface-card rounded-3xl p-8 sm:p-12 lg:p-16 mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-5 max-w-2xl">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-vermilion uppercase">
              03 / Hubungi Kami
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.8vw,4.6rem)] leading-[0.95] tracking-[-0.04em] text-bone">
              Punya ide seru?
              <span className="block text-stone/90">Mari kita wujudkan.</span>
            </h2>
            <p className="text-stone text-sm sm:text-base leading-relaxed max-w-xl">
              Hubungi langsung lewat channel di bawah untuk konsultasi konsep,
              tanya harga, atau langsung mulai pesanan desainmu.
            </p>
          </div>

          <button
            id="contact-primary-whatsapp"
            type="button"
            onClick={(e) => openExternalSafe(buildWhatsAppUrl(), e)}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-display font-bold text-base btn-primary shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Chat WhatsApp</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Contact Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* WhatsApp */}
          <button
            id="contact-card-whatsapp"
            type="button"
            onClick={(e) => openExternalSafe(buildWhatsAppUrl(), e)}
            className="group surface-card surface-card-hover rounded-2xl p-6 text-left flex flex-col justify-between min-h-[168px] cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-bone/[0.05] border border-hairline flex items-center justify-center text-bone group-hover:bg-vermilion group-hover:text-obsidian group-hover:border-vermilion transition-colors">
                <MessageCircle className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-ash group-hover:text-vermilion transition-colors" />
            </div>
            <div className="pt-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-ash">
                Fast Response
              </p>
              <h3 className="font-display font-bold text-lg text-bone mt-1">
                WhatsApp
              </h3>
              <p className="text-sm text-stone mt-0.5">Chat sekarang</p>
            </div>
          </button>

          {/* Instagram */}
          <button
            id="contact-card-instagram"
            type="button"
            onClick={(e) => openExternalSafe(STUDIO.instagramUrl, e)}
            className="group surface-card surface-card-hover rounded-2xl p-6 text-left flex flex-col justify-between min-h-[168px] cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-bone/[0.05] border border-hairline flex items-center justify-center text-bone group-hover:bg-vermilion group-hover:text-obsidian group-hover:border-vermilion transition-colors">
                <InstagramGlyph className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-ash group-hover:text-vermilion transition-colors" />
            </div>
            <div className="pt-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-ash">
                Portfolio & DM
              </p>
              <h3 className="font-display font-bold text-lg text-bone mt-1">
                Instagram
              </h3>
              <p className="text-sm text-stone mt-0.5">{STUDIO.instagramHandle}</p>
            </div>
          </button>

          {/* TikTok */}
          <button
            id="contact-card-tiktok"
            type="button"
            onClick={(e) => openExternalSafe(STUDIO.tiktokUrl, e)}
            className="group surface-card surface-card-hover rounded-2xl p-6 text-left flex flex-col justify-between min-h-[168px] cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-bone/[0.05] border border-hairline flex items-center justify-center text-bone group-hover:bg-vermilion group-hover:text-obsidian group-hover:border-vermilion transition-colors">
                <Music2 className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-ash group-hover:text-vermilion transition-colors" />
            </div>
            <div className="pt-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-ash">
                Reels & Live
              </p>
              <h3 className="font-display font-bold text-lg text-bone mt-1">
                TikTok
              </h3>
              <p className="text-sm text-stone mt-0.5">{STUDIO.tiktokHandle}</p>
            </div>
          </button>

          {/* Operational Hours with live WIB status */}
          <div className="surface-card rounded-2xl p-6 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-center justify-between">
              <span className="w-10 h-10 rounded-xl bg-bone/[0.05] border border-hairline flex items-center justify-center text-bone">
                <Clock className="w-5 h-5" />
              </span>
              {isOpenNow !== null && (
                <span
                  className={`inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full border ${
                    isOpenNow
                      ? "text-emerald-300 border-emerald-400/25 bg-emerald-500/10"
                      : "text-stone border-hairline bg-bone/[0.04]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isOpenNow ? "bg-emerald-400" : "bg-ash"
                    }`}
                  />
                  {isOpenNow ? "Buka" : "Tutup"}
                </span>
              )}
            </div>
            <div className="pt-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-ash">
                Jam Operasional
              </p>
              <h3 className="font-display font-bold text-lg text-bone mt-1">
                09.00 – 20.00 WIB
              </h3>
              <p className="text-sm text-stone mt-0.5">Senin – Minggu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}