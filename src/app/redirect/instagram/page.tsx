"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { STUDIO } from "@/lib/studio-data";

export default function InstagramRedirect() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = STUDIO.instagramUrl;
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="studio-ambient absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-sm w-full surface-card rounded-3xl p-8">
        <div className="w-12 h-12 rounded-2xl bg-bone/[0.06] border border-hairline flex items-center justify-center mx-auto mb-5 text-vermilion">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
        </div>
        <h1 className="font-display font-bold text-2xl text-bone tracking-[-0.02em] mb-2">
          Membuka Instagram...
        </h1>
        <p className="text-stone text-sm mb-6">
          Jika tidak terbuka otomatis, klik tombol di bawah ini.
        </p>
        <a
          href={STUDIO.instagramUrl}
          className="w-full py-3.5 px-5 rounded-full font-display font-bold text-sm btn-primary inline-flex items-center justify-center gap-2 mb-5"
        >
          <span>Buka Instagram</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-stone text-xs font-mono-tech uppercase tracking-[0.16em] hover:text-bone transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali</span>
          </Link>
        </div>
      </div>
    </main>
  );
}