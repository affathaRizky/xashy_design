"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Info,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  CHARACTER_ITEMS,
  CHARACTER_STYLES,
  OTHER_DESIGNS,
  OVERLAY_TIERS,
  buildWhatsAppUrl,
  openExternalSafe,
} from "@/lib/studio-data";

type TabId = "all" | "overlay" | "karakter" | "lainnya";

const TABS: { id: TabId; label: string }[] = [
  { id: "all", label: "Semua Paket" },
  { id: "overlay", label: "Overlay Stream" },
  { id: "karakter", label: "Karakter Animasi" },
  { id: "lainnya", label: "Desain Lainnya" },
];

function validTab(value: string | null): TabId {
  return value === "overlay" || value === "karakter" || value === "lainnya"
    ? value
    : "all";
}

function PriceListContent({ initialTab }: { initialTab: TabId }) {
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);

  const showOverlay = activeTab === "all" || activeTab === "overlay";
  const showKarakter = activeTab === "all" || activeTab === "karakter";
  const showLainnya = activeTab === "all" || activeTab === "lainnya";

  return (
    <div className="min-h-screen bg-obsidian text-bone flex flex-col">
      <Navbar />

      <main className="relative flex-1 pt-28 sm:pt-36 pb-24 overflow-hidden">
        <div className="studio-ambient absolute inset-0 pointer-events-none opacity-80" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          {/* Top Back Link & Heading */}
          <div className="mb-12 sm:mb-16">
            <Link
              id="pricelist-back-home"
              href="/"
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.18em] text-stone hover:text-bone transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </Link>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
              <div className="space-y-4">
                <p className="font-mono-tech text-xs tracking-[0.22em] text-vermilion uppercase">
                  XashyDesign / Pricelist 2026
                </p>
                <h1 className="font-display font-extrabold text-[clamp(2.5rem,6.5vw,5.2rem)] leading-[0.92] tracking-[-0.045em] text-bone">
                  Daftar Harga
                  <span className="text-vermilion">.</span>
                </h1>
              </div>

              <p className="text-stone text-sm sm:text-base max-w-md leading-relaxed">
                Harga transparan untuk setiap kebutuhan visualmu. Klik tombol
                order untuk langsung diskusi konsep lewat WhatsApp.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori harga"
              className="flex flex-wrap items-center gap-2 pt-8"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`pricelist-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-bone text-obsidian font-semibold"
                        : "bg-bone/[0.04] text-stone border border-hairline hover:text-bone hover:border-hairline-strong"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ================= SECTION: OVERLAY LIVE STREAM ================= */}
          {showOverlay && (
            <section id="overlay" className="mb-20 sm:mb-24 scroll-mt-28">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-ash uppercase">
                    01 / Broadcast Visual
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-[-0.03em] mt-2">
                    Overlay Live Stream
                  </h2>
                </div>
                <p className="text-sm text-stone max-w-sm">
                  Tersedia untuk format Portrait (TikTok/IG) maupun Landscape
                  (YouTube/Twitch).
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {OVERLAY_TIERS.map((tier) => (
                  <article
                    key={tier.id}
                    className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                      tier.highlighted
                        ? "bg-obsidian-elevated border border-vermilion/60 shadow-[0_24px_60px_-24px_rgba(255,77,28,0.28)]"
                        : "surface-card"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                        <h3 className="font-display font-extrabold text-xl tracking-[-0.03em] text-bone">
                          {tier.name}
                        </h3>
                        {tier.badge && (
                          <span
                            className={`font-mono-tech text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 ${
                              tier.highlighted
                                ? "bg-vermilion text-obsidian font-semibold"
                                : "bg-bone/[0.07] text-stone border border-hairline"
                            }`}
                          >
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <div className="mb-5 pb-6 border-b border-hairline">
                        <p className="font-display font-extrabold text-[clamp(1.65rem,2.4vw,2.1rem)] text-bone tracking-[-0.03em] whitespace-nowrap">
                          {tier.price}
                          <span className="text-stone text-base font-medium">,-</span>
                        </p>
                        <p className="text-stone text-sm leading-relaxed mt-3">
                          {tier.description}
                        </p>
                      </div>

                      <ul className="space-y-3.5 mb-8">
                        {tier.features.map((feat) => (
                          <li
                            key={feat.label}
                            className="flex items-start gap-3 text-sm"
                          >
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                tier.highlighted
                                  ? "bg-vermilion/20 text-vermilion"
                                  : "bg-bone/[0.07] text-bone"
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-bone/95">
                              {feat.label}
                              {feat.note && (
                                <span className="text-ash ml-1.5">
                                  ({feat.note})
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      id={`order-overlay-${tier.id}`}
                      type="button"
                      onClick={(e) =>
                        openExternalSafe(buildWhatsAppUrl(tier.orderName), e)
                      }
                      className={`w-full py-3.5 px-5 rounded-full font-display font-bold text-sm flex items-center justify-center gap-2 cursor-pointer ${
                        tier.highlighted ? "btn-primary" : "btn-ivory"
                      }`}
                    >
                      <span>Order {tier.name}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* ================= SECTION: KARAKTER ANIMASI ABSEN ================= */}
          {showKarakter && (
            <section id="karakter" className="mb-20 sm:mb-24 scroll-mt-28">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-ash uppercase">
                    02 / Mascot & Motion
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-[-0.03em] mt-2">
                    Karakter Animasi Absen
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CHARACTER_STYLES.map((style) => (
                    <span
                      key={style}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bone/[0.04] border border-hairline text-xs text-stone"
                    >
                      <Sparkles className="w-3 h-3 text-vermilion" />
                      {style}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CHARACTER_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    className="surface-card surface-card-hover rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-vermilion">
                        Paket {item.variant}
                      </span>
                      <h3 className="font-display font-bold text-2xl text-bone tracking-[-0.02em] mt-2 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-stone text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-hairline">
                      <p className="font-display font-extrabold text-2xl sm:text-3xl text-bone">
                        {item.price}
                        <span className="text-stone text-base font-medium">
                          ,-
                        </span>
                      </p>
                      <button
                        id={`order-${item.id}`}
                        type="button"
                        onClick={(e) =>
                          openExternalSafe(buildWhatsAppUrl(item.orderName), e)
                        }
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-display font-bold text-sm btn-ivory cursor-pointer"
                      >
                        <span>Order Sekarang</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Helpful Info Note */}
              <div className="mt-6 rounded-2xl border border-hairline bg-bone/[0.03] p-5 sm:p-6 flex flex-col sm:flex-row gap-4 text-sm text-stone">
                <Info className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
                <div className="space-y-1.5 leading-relaxed">
                  <p>
                    Karakter dapat dibuat dari foto yang kamu kirimkan atau
                    dirancang khusus sesuai request dan konsep pribadimu.
                  </p>
                  <p className="text-ash">
                    Pilihan gaya karakter: Anime, Anime Chibi, dan Disney.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* ================= SECTION: DESAIN LAINNYA ================= */}
          {showLainnya && (
            <section id="lainnya" className="mb-20 scroll-mt-28">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-ash uppercase">
                    03 / Identity & Content
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-bone tracking-[-0.03em] mt-2">
                    Desain Lainnya
                  </h2>
                </div>
                <p className="text-sm text-stone">
                  Semua layanan bebas request sesuai karakter brandmu.
                </p>
              </div>

              <div className="divide-y divide-hairline border-y border-hairline">
                {OTHER_DESIGNS.map((item, idx) => (
                  <article
                    key={item.id}
                    className="group py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:bg-bone/[0.02] transition-colors px-2 sm:px-4 rounded-xl"
                  >
                    <div className="flex items-start gap-4 sm:gap-6 flex-1">
                      <span className="font-mono-tech text-xs text-ash pt-1.5 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-bone tracking-[-0.02em] group-hover:text-vermilion transition-colors">
                          {item.title}
                        </h3>
                        <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-vermilion/90">
                          {item.subtitle}
                        </p>
                        <p className="text-stone text-sm leading-relaxed max-w-xl">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-5 pl-8 md:pl-0 shrink-0">
                      <p className="font-display font-extrabold text-xl sm:text-2xl text-bone whitespace-nowrap">
                        {item.price}
                        <span className="text-stone text-sm font-medium">
                          ,-
                        </span>
                      </p>
                      <button
                        id={`order-${item.id}`}
                        type="button"
                        onClick={(e) =>
                          openExternalSafe(buildWhatsAppUrl(item.orderName), e)
                        }
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-display font-bold text-xs uppercase tracking-wider btn-ghost group-hover:bg-vermilion group-hover:text-obsidian group-hover:border-vermilion transition-all cursor-pointer"
                      >
                        <span>Order</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Custom Request Bottom Banner */}
          <div className="surface-card rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-bone tracking-[-0.02em]">
                Butuh paket custom?
              </h2>
              <p className="text-stone text-sm sm:text-base mt-1.5">
                Konsultasikan kebutuhan proyek khususmu secara gratis sebelum
                mulai order.
              </p>
            </div>
            <button
              id="pricelist-custom-cta"
              type="button"
              onClick={(e) =>
                openExternalSafe(buildWhatsAppUrl("Custom Design"), e)
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-display font-bold text-sm btn-primary shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya via WhatsApp</span>
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function PriceListParamReader() {
  const searchParams = useSearchParams();
  const initialTab = validTab(searchParams.get("tab"));
  return <PriceListContent key={initialTab} initialTab={initialTab} />;
}

export default function PriceListPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-obsidian flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-bone/15 border-t-vermilion animate-spin" />
        </div>
      }
    >
      <PriceListParamReader />
    </Suspense>
  );
}