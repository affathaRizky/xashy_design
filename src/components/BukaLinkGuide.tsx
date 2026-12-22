"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  Copy,
  ExternalLink,
  FolderOpen,
  Link2,
  MessageCircle,
  MoreHorizontal,
  Star,
  X,
} from "lucide-react";
import BrandMark from "./BrandMark";
import {
  STUDIO,
  buildWhatsAppUrl,
  openExternalSafe,
  openWhatsAppDirect,
} from "@/lib/studio-data";

const WEBSITE_URL = "https://xashydesign.vercel.app";

function formatLocalPhone(number: string): string {
  const local = number.startsWith("62") ? `0${number.slice(2)}` : number;
  return local.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
}

function InstagramGlyph({ className = "w-4 h-4" }: { className?: string }) {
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

async function copyTextSafe(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted WebViews
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export default function BukaLinkGuide() {
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project") || undefined;
  const whatsappUrl = buildWhatsAppUrl(projectParam);
  const rawLocalPhone = STUDIO.whatsappNumber.startsWith("62")
    ? `0${STUDIO.whatsappNumber.slice(2)}`
    : STUDIO.whatsappNumber;
  const displayPhone = formatLocalPhone(STUDIO.whatsappNumber);

  const [copiedKey, setCopiedKey] = useState<"phone" | "site" | null>(null);

  const handleCopy = async (key: "phone" | "site", value: string) => {
    const ok = await copyTextSafe(value);
    if (!ok) return;
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  return (
    <main className="relative min-h-screen bg-obsidian text-bone flex flex-col justify-between overflow-hidden px-5 py-8 sm:py-12">
      <div className="studio-ambient absolute inset-0 pointer-events-none" />

      {/* Top minimal brand header */}
      <div className="relative z-10 max-w-md w-full mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 group"
          aria-label="Beranda XashyDesign"
        >
          <BrandMark className="w-7 h-7 text-bone transition-transform duration-500 group-hover:rotate-90" />
          <span className="font-display font-extrabold text-sm tracking-[-0.03em] text-bone">
            XASHY<span className="text-stone">DESIGN</span>
            <span className="text-ice">.</span>
          </span>
        </Link>

        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-ice bg-ice/10 border border-ice/25 px-2.5 py-1 rounded-full">
          Panduan Link
        </span>
      </div>

      {/* Main Guide Content */}
      <div className="relative z-10 max-w-md w-full mx-auto my-8 space-y-5">
        <div className="space-y-2.5 text-center sm:text-left">
          <h1 className="font-display font-extrabold text-[clamp(1.75rem,6vw,2.3rem)] leading-[1.05] tracking-[-0.035em] text-bone">
            Link Tidak Kebuka
            <span className="text-chrome block">dari TikTok?</span>
          </h1>
          <p className="text-sm text-stone leading-relaxed">
            Browser bawaan TikTok sering membatasi link ke aplikasi lain seperti
            WhatsApp, Instagram, Katalog, dan Testimoni. Ikuti 3 langkah singkat
            ini supaya semua link terbuka normal.
          </p>
        </div>

        {/* Visual Mockup of TikTok Top Bar */}
        <div className="surface-card rounded-2xl p-4">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-ash mb-3">
            Contoh posisi tombol di atas layar
          </p>
          <div className="rounded-xl bg-[#060708] border border-hairline px-3 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-ash shrink-0">
              <ChevronLeft className="w-4 h-4" />
              <X className="w-4 h-4" />
            </div>

            <div className="min-w-0 text-center">
              <p className="text-[11px] font-semibold text-bone/90 truncate">
                XashyDesign
              </p>
              <p className="text-[10px] text-ash truncate">
                xashydesign.vercel.app
              </p>
            </div>

            <div className="relative shrink-0">
              <span className="absolute -inset-1 rounded-full border border-ice/70 status-ring text-ice" />
              <span className="relative w-8 h-8 rounded-full bg-ice/15 border border-ice/70 flex items-center justify-center text-ice">
                <MoreHorizontal className="w-4 h-4" />
              </span>
            </div>
          </div>
          <p className="text-[11px] text-ice font-medium text-right mt-2.5 pr-1">
            ↑ Ketuk titik tiga ini
          </p>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="surface-card rounded-2xl p-5 space-y-4">
          <div className="flex items-start gap-3.5">
            <span className="font-mono-tech text-[11px] font-semibold w-7 h-7 rounded-full bg-ice/15 border border-ice/35 text-ice flex items-center justify-center shrink-0 mt-0.5">
              01
            </span>
            <div>
              <h2 className="font-display font-bold text-sm text-bone">
                Ketuk titik tiga (<span className="text-ice">•••</span>) di pojok kanan atas
              </h2>
              <p className="text-xs text-stone mt-1 leading-relaxed">
                Ada di bar atas layar TikTok saat membuka link ini.
              </p>
            </div>
          </div>

          <div className="border-t border-hairline" />

          <div className="flex items-start gap-3.5">
            <span className="font-mono-tech text-[11px] font-semibold w-7 h-7 rounded-full bg-ice/15 border border-ice/35 text-ice flex items-center justify-center shrink-0 mt-0.5">
              02
            </span>
            <div>
              <h2 className="font-display font-bold text-sm text-bone inline-flex items-center gap-1.5 flex-wrap">
                <span>Pilih</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-bone/[0.08] border border-hairline-strong text-bone text-xs">
                  <ExternalLink className="w-3 h-3 text-ice" />
                  Buka di Browser
                </span>
              </h2>
              <p className="text-xs text-stone mt-1 leading-relaxed">
                Atau <strong>&ldquo;Open in Browser&rdquo;</strong> untuk berpindah ke Safari / Chrome.
              </p>
            </div>
          </div>

          <div className="border-t border-hairline" />

          <div className="flex items-start gap-3.5">
            <span className="font-mono-tech text-[11px] font-semibold w-7 h-7 rounded-full bg-ice/15 border border-ice/35 text-ice flex items-center justify-center shrink-0 mt-0.5">
              03
            </span>
            <div>
              <h2 className="font-display font-bold text-sm text-bone">
                Buka link yang kamu butuhkan
              </h2>
              <p className="text-xs text-stone mt-1 leading-relaxed">
                Setelah pindah ke browser, WhatsApp, Katalog, Instagram, dan semua link lain akan terbuka lancar.
              </p>
            </div>
          </div>
        </div>

        {/* Direct Links */}
        <div className="space-y-2.5">
          <a
            id="buka-link-whatsapp"
            href={whatsappUrl}
            onClick={(e) => openWhatsAppDirect(projectParam, e)}
            className="w-full py-3.5 px-5 rounded-full font-display font-bold text-sm btn-primary flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              id="buka-link-catalog"
              href={STUDIO.catalogUrl}
              onClick={(e) => openExternalSafe(STUDIO.catalogUrl, e)}
              className="py-2.5 px-3.5 rounded-xl text-xs font-semibold btn-ghost flex items-center justify-center gap-1.5"
            >
              <FolderOpen className="w-3.5 h-3.5 text-ice shrink-0" />
              <span>Katalog</span>
            </a>

            <a
              id="buka-link-instagram"
              href={STUDIO.instagramUrl}
              onClick={(e) => openExternalSafe(STUDIO.instagramUrl, e)}
              className="py-2.5 px-3.5 rounded-xl text-xs font-semibold btn-ghost flex items-center justify-center gap-1.5"
            >
              <InstagramGlyph className="w-3.5 h-3.5 text-ice shrink-0" />
              <span>Instagram</span>
            </a>

            <a
              id="buka-link-testimonials"
              href={STUDIO.testimonialsUrl}
              onClick={(e) => openExternalSafe(STUDIO.testimonialsUrl, e)}
              className="py-2.5 px-3.5 rounded-xl text-xs font-semibold btn-ghost flex items-center justify-center gap-1.5"
            >
              <Star className="w-3.5 h-3.5 text-ice shrink-0" />
              <span>Testimoni</span>
            </a>
          </div>
        </div>

        {/* Copy Fallback (Works Inside Any WebView) */}
        <div className="surface-card rounded-2xl p-4 space-y-3">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-ash text-center">
            Atau salin manual untuk dibuka di browser
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              id="buka-link-copy-site"
              type="button"
              onClick={() => handleCopy("site", WEBSITE_URL)}
              className="py-2.5 px-3.5 rounded-xl text-xs font-semibold btn-ghost flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedKey === "site" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Link Tersalin!</span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5 text-ice" />
                  <span>Salin Link Web</span>
                </>
              )}
            </button>

            <button
              id="buka-link-copy-phone"
              type="button"
              onClick={() => handleCopy("phone", rawLocalPhone)}
              className="py-2.5 px-3.5 rounded-xl text-xs font-semibold btn-ghost flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedKey === "phone" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Nomor Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-ice" />
                  <span>{displayPhone}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom back link */}
      <div className="relative z-10 max-w-md w-full mx-auto text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-stone hover:text-bone transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Website</span>
        </Link>
      </div>
    </main>
  );
}
