import type { Metadata } from "next";
import { Suspense } from "react";
import BukaLinkGuide from "@/components/BukaLinkGuide";

export const metadata: Metadata = {
  title: "Cara Buka Link dari TikTok — XashyDesign",
  description:
    "Panduan singkat membuka link WhatsApp, Katalog, Instagram, dan lainnya dari TikTok dengan mengetuk titik tiga dan memilih Buka di Browser.",
};

export default function BukaLinkPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-obsidian flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-bone/15 border-t-ice animate-spin" />
        </div>
      }
    >
      <BukaLinkGuide />
    </Suspense>
  );
}
