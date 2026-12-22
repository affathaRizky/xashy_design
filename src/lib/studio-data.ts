export const STUDIO = {
  name: "XashyDesign",
  shortMark: "X",
  tagline: "Good Design, Good Impact!",
  location: "Bandung, Indonesia",
  email: "sashyys28@gmail.com",
  whatsappNumber: "6283171099307",
  hoursLabel: "Senin – Minggu · 09.00 – 20.00 WIB",
  instagramUrl: "https://www.instagram.com/_xsdesign/",
  instagramHandle: "@_xsdesign",
  tiktokUrl: "https://tiktok.com/@urfavsashy_",
  tiktokHandle: "@urfavsashy_",
  catalogUrl:
    "https://drive.google.com/drive/u/3/folders/1-qWqmQ-Cw4TjgMu8Ni0G_U1XIv5x0g7Q",
  testimonialsUrl:
    "https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MDYzMTM0NDYyNDkyMTQ2?story_media_id=3932360717206749838_80053152698&stkn=MXF0bGkwYmZoNjljNQ==",
  creditUrl: "https://www.instagram.com/affatha.rizkyy/",
  creditLabel: "Build with ♥ By Xashy Husbando",
} as const;

export function buildWhatsAppLinks(projectName?: string) {
  const message = projectName
    ? `Halo Min, mau order project ${projectName} dong!`
    : "Halo Min, mau order dong!";
  const encodedText = encodeURIComponent(message);
  const phone = STUDIO.whatsappNumber;
  const webUrl = `https://wa.me/${phone}?text=${encodedText}`;
  const apiUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodedText}`;
  const schemeUrl = `whatsapp://send?phone=${phone}&text=${encodedText}`;
  const androidIntentUrl = `intent://send?phone=${phone}&text=${encodedText}#Intent;scheme=whatsapp;S.browser_fallback_url=${encodeURIComponent(apiUrl)};end`;

  return { webUrl, apiUrl, schemeUrl, androidIntentUrl };
}

export function buildWhatsAppUrl(projectName?: string): string {
  return buildWhatsAppLinks(projectName).webUrl;
}

export function openWhatsAppDirect(
  projectName?: string,
  e?: React.MouseEvent
): void {
  if (e) e.preventDefault();
  if (typeof window === "undefined") return;

  const { webUrl, apiUrl, schemeUrl, androidIntentUrl } =
    buildWhatsAppLinks(projectName);
  const ua = navigator.userAgent || "";
  const isAndroid = /android/i.test(ua);
  const isIOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isAndroid) {
    // Handles both WhatsApp & WhatsApp Business without locking to one package,
    // and falls back directly to api.whatsapp.com if neither is installed.
    window.location.href = androidIntentUrl;
    return;
  }

  if (isIOS) {
    let fallbackTimer = 0;
    const cleanup = () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", cleanup);
    };
    const onHide = () => {
      if (document.hidden) cleanup();
    };
    window.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", cleanup);

    fallbackTimer = window.setTimeout(() => {
      cleanup();
      if (!document.hidden) {
        window.location.href = apiUrl;
      }
    }, 1800);

    window.location.href = schemeUrl;
    return;
  }

  window.open(webUrl, "_blank", "noopener,noreferrer");
}

export function openExternalSafe(url: string, e?: React.MouseEvent): void {
  if (e) e.preventDefault();
  window.open(url, "_blank", "noopener,noreferrer");
}

export type ShowcaseItem = {
  index: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  href: string;
};

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    index: "01",
    title: "Overlay Live Stream",
    category: "Broadcast Visual",
    image: "/images/showcase-overlay.jpg",
    alt: "Showcase desain overlay livestream modern XashyDesign",
    href: "/pricelist?tab=overlay",
  },
  {
    index: "02",
    title: "Karakter Animasi",
    category: "Mascot & Motion",
    image: "/images/showcase-character.jpg",
    alt: "Showcase ilustrasi karakter animasi chibi XashyDesign",
    href: "/pricelist?tab=karakter",
  },
  {
    index: "03",
    title: "Logo & Brand System",
    category: "Identity & Social",
    image: "/images/showcase-branding.jpg",
    alt: "Showcase identitas brand, logo, dan desain sosial media XashyDesign",
    href: "/pricelist?tab=lainnya",
  },
];

export type ServiceItem = {
  index: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  priceFrom: string;
  tag: string;
  href: string;
};

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    id: "karakter",
    title: "Karakter Animasi Absen",
    shortTitle: "Karakter Animasi",
    description:
      "Desain karakter animasi untuk absen livestream dengan pilihan gerakan random atau request custom (Anime, Anime Chibi, Disney).",
    priceFrom: "IDR 40K",
    tag: "Motion",
    href: "/pricelist?tab=karakter",
  },
  {
    index: "02",
    id: "overlay",
    title: "Overlay Live Stream",
    shortTitle: "Stream Overlay",
    description:
      "Visual overlay profesional untuk siaran langsung portrait maupun landscape—dari gaya clean minimalis hingga 3D & background animasi.",
    priceFrom: "IDR 50K",
    tag: "Broadcast",
    href: "/pricelist?tab=overlay",
  },
  {
    index: "03",
    id: "logo",
    title: "Desain Logo",
    shortTitle: "Logo Design",
    description:
      "Pembuatan identitas logo kuat dan ikonik untuk brand, toko online, komunitas, maupun personal branding sesuai request.",
    priceFrom: "IDR 40K",
    tag: "Identity",
    href: "/pricelist?tab=lainnya",
  },
  {
    index: "04",
    id: "social",
    title: "Social Media Design",
    shortTitle: "Social Media",
    description:
      "Desain pricelist, katalog produk, postingan promosi, banner, dan template sosial media yang konsisten serta siap posting.",
    priceFrom: "IDR 35K",
    tag: "Content",
    href: "/pricelist?tab=lainnya",
  },
  {
    index: "05",
    id: "stream-branding",
    title: "Stream Branding Overlay",
    shortTitle: "Stream Branding",
    description:
      "Paket elemen branding di layar live: custom logo kecil, store icons, badge, hingga mini promo overlay untuk meningkatkan konversi.",
    priceFrom: "IDR 50K",
    tag: "Branding",
    href: "/pricelist?tab=lainnya",
  },
  {
    index: "06",
    id: "cv",
    title: "Desain CV",
    shortTitle: "CV Design",
    description:
      "Curriculum Vitae rapi, modern, dan enak dibaca recruiter dengan tata letak profesional yang bisa disesuaikan kebutuhanmu.",
    priceFrom: "IDR 15K",
    tag: "Editorial",
    href: "/pricelist?tab=lainnya",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Diskusi Konsep",
    desc: "Ceritakan brief, referensi gaya, ukuran (portrait/landscape), dan kebutuhan visualmu lewat WhatsApp.",
  },
  {
    step: "02",
    title: "Eksplorasi & Draft",
    desc: "Kami menyusun komposisi awal, palet warna, dan elemen karakter agar selaras dengan identitas brandmu.",
  },
  {
    step: "03",
    title: "Revisi & Polish",
    desc: "Penyesuaian detail bersama sampai hasil visual benar-benar tajam, proporsional, dan memuaskan.",
  },
  {
    step: "04",
    title: "Final Siap Pakai",
    desc: "File akhir resolusi tinggi dikirim rapi dan siap langsung dipakai untuk livestream maupun sosial media.",
  },
];

export type OverlayTier = {
  id: string;
  name: string;
  price: string;
  orderName: string;
  badge?: string;
  highlighted?: boolean;
  description: string;
  features: { label: string; note?: string }[];
};

export const OVERLAY_TIERS: OverlayTier[] = [
  {
    id: "basic",
    name: "BASIC",
    price: "IDR 50.000",
    orderName: "Overlay Live Stream Basic",
    description:
      "Untuk desain sederhana, clean, dan minimalis tanpa karakter animasi.",
    features: [
      { label: "Frame Facecam", note: "Pakai / Tidak" },
      { label: "Landscape atau Portrait" },
    ],
  },
  {
    id: "advanced",
    name: "ADVANCED",
    price: "IDR 85.000",
    orderName: "Overlay Live Stream Advanced",
    badge: "Populer",
    highlighted: true,
    description:
      "Untuk desain dengan detail tambahan, 1 karakter animasi, ornamen, dan efek visual yang menarik.",
    features: [
      { label: "Frame Facecam", note: "Pakai / Tidak" },
      { label: "Landscape atau Portrait" },
      { label: "+1 Karakter Animasi", note: "Berlaku Kelipatan" },
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "IDR 125.000",
    orderName: "Overlay Live Stream Premium",
    badge: "Lengkap",
    description:
      "Untuk desain kompleks dengan banyak detail, efek 3D, 1 karakter animasi, background animasi, dan komposisi khusus.",
    features: [
      { label: "Frame Facecam", note: "Pakai / Tidak" },
      { label: "Landscape atau Portrait" },
      { label: "+1 Karakter Animasi", note: "Berlaku Kelipatan" },
      { label: "Efek 3D & Background Animasi" },
    ],
  },
];

export const CHARACTER_ITEMS = [
  {
    id: "char-random",
    title: "Gerakan Karakter Animasi",
    variant: "RANDOM",
    price: "IDR 40.000",
    orderName: "Gerakan Karakter Animasi (Random)",
    description:
      "Animasi karakter dengan variasi gerakan dinamis pilihan studio untuk menemani sesi live stream.",
  },
  {
    id: "char-request",
    title: "Gerakan Karakter Animasi",
    variant: "REQUEST",
    price: "IDR 55.000",
    orderName: "Gerakan Karakter Animasi (Request)",
    description:
      "Gerakan animasi custom sesuai permintaan khusus untuk gestur dan ekspresi yang lebih personal.",
  },
];

export const CHARACTER_STYLES = [
  "Karakter Anime",
  "Karakter Anime Chibi",
  "Karakter Disney",
];

export const OTHER_DESIGNS = [
  {
    id: "overlay-photo",
    title: "Overlay Photo",
    subtitle: "ALL DESAIN BEBAS REQUEST",
    description:
      "Desain frame & overlay foto profesional yang disesuaikan dengan konsep visual acara atau kontenmu.",
    price: "IDR 40.000",
    orderName: "Overlay Photo",
  },
  {
    id: "logo-design",
    title: "Desain Logo",
    subtitle: "ALL DESAIN BEBAS REQUEST",
    description:
      "Pembuatan logo tajam dan berkarakter untuk toko, streamer, kreator, maupun personal branding.",
    price: "IDR 40.000",
    orderName: "Desain Logo",
  },
  {
    id: "social-media",
    title: "Social Media Desain Service",
    subtitle: "BEBAS REQUEST",
    description:
      "Jasa desain pricelist, katalog produk, postingan promosi, banner, dan template sosial media.",
    price: "IDR 35.000",
    orderName: "Social Media Desain Service",
  },
  {
    id: "stream-branding-video",
    title: "Stream Branding Overlay Video",
    subtitle: "Custom Logo • Store Icons • Mini Promo Overlay • Livestream Branding",
    description:
      "Elemen branding di layar livestream, termasuk logo kecil, badge, dan overlay promosi.",
    price: "IDR 50.000",
    orderName: "Stream Branding Overlay Video",
  },
  {
    id: "desain-cv",
    title: "Desain CV",
    subtitle: "ALL DESAIN BEBAS REQUEST",
    description:
      "Desain Curriculum Vitae bersih dan profesional agar profilmu langsung mencuri perhatian.",
    price: "IDR 15.000",
    orderName: "Desain CV",
  },
];
