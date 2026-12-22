"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Music2 } from "lucide-react";
import { STUDIO } from "@/lib/studio-data";

export default function TikTokRedirect() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = STUDIO.tiktokUrl;
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="studio-ambient absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-sm w-full surface-card rounded-3xl p-8">
        <div className="w-12 h-12 rounded-2xl bg-bone/[0.06] border border-hairline flex items-center justify-center mx-auto mb-5 text-vermilion">
          <Music2 className="w-6 h-6" />
        </div>
        <h1 className="font-display font-bold text-2xl text-bone tracking-[-0.02em] mb-2">
          Membuka TikTok...
        </h1>
        <p className="text-stone text-sm mb-6">
          Jika tidak terbuka otomatis, klik tombol di bawah ini.
        </p>
        <a
          href={STUDIO.tiktokUrl}
          className="w-full py-3.5 px-5 rounded-full font-display font-bold text-sm btn-primary inline-flex items-center justify-center gap-2 mb-5"
        >
          <span>Buka TikTok</span>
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