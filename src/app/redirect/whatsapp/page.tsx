"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, openWhatsAppDirect } from "@/lib/studio-data";

function RedirectContent() {
  const searchParams = useSearchParams();
  const project = searchParams.get("project") || "Jasa Desain";
  const decodedProject = decodeURIComponent(project);
  const whatsappUrl = buildWhatsAppUrl(decodedProject);

  useEffect(() => {
    const timer = setTimeout(() => {
      openWhatsAppDirect(decodedProject);
    }, 250);
    return () => clearTimeout(timer);
  }, [decodedProject]);

  return (
    <main className="min-h-screen bg-obsidian text-bone flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      <div className="studio-ambient absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-md w-full surface-card rounded-3xl p-8 sm:p-10">
        <div className="w-14 h-14 bg-ice/15 border border-ice/30 rounded-2xl flex items-center justify-center mx-auto mb-6 text-ice">
          <MessageCircle className="w-7 h-7" />
        </div>

        <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ash mb-2">
          Direct Order
        </p>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-bone tracking-[-0.02em] mb-3">
          Siap Order?
        </h1>
        <p className="text-stone text-sm mb-8 leading-relaxed">
          Klik tombol di bawah untuk langsung terhubung dengan admin XashyDesign
          di WhatsApp.
        </p>

        <a
          href={whatsappUrl}
          onClick={(e) => openWhatsAppDirect(decodedProject, e)}
          className="w-full py-4 rounded-full font-display font-bold text-sm btn-primary flex items-center justify-center gap-2 mb-6"
        >
          <span>Buka WhatsApp Sekarang</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <div className="bg-bone/[0.04] border border-hairline rounded-2xl p-4 text-left flex items-start gap-3">
          <Info className="w-4 h-4 text-ice shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed text-stone">
            <p className="font-semibold text-bone mb-1">
              Tips untuk pengguna TikTok
            </p>
            <p>
              Jika tombol tidak merespon, ketuk <strong>titik tiga (...)</strong>{" "}
              di pojok kanan atas lalu pilih{" "}
              <strong>&ldquo;Buka di Browser&rdquo;</strong>.
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-1.5 text-stone text-xs font-mono-tech uppercase tracking-[0.16em] hover:text-bone transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Website</span>
        </Link>
      </div>
    </main>
  );
}

export default function WhatsAppRedirect() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-obsidian flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-bone/15 border-t-ice animate-spin" />
        </div>
      }
    >
      <RedirectContent />
    </Suspense>
  );
}