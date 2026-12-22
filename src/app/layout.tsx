import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0c0c0e",
};

export const metadata: Metadata = {
  title: "XashyDesign — Creative Design Studio",
  description:
    "Studio jasa desain grafis modern untuk overlay livestream, karakter animasi, logo, sosial media, stream branding, dan CV profesional.",
  keywords: [
    "jasa desain grafis",
    "overlay livestream",
    "karakter animasi",
    "desain logo",
    "social media design",
    "desain cv",
    "XashyDesign",
  ],
  authors: [{ name: "XashyDesign" }],
  creator: "XashyDesign",
  openGraph: {
    title: "XashyDesign — Creative Design Studio",
    description:
      "Good Design, Good Impact! Jasa overlay livestream, karakter animasi, logo, dan konten sosial media profesional.",
    url: "https://xashydesign.vercel.app",
    siteName: "XashyDesign",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "XashyDesign — Creative Design Studio",
    description:
      "Good Design, Good Impact! Jasa overlay livestream, karakter animasi, logo, dan konten sosial media profesional.",
  },
  other: {
    "format-detection": "telephone=no, date=no, address=no, email=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="studio-grain bg-obsidian text-bone font-sans antialiased selection:bg-vermilion selection:text-obsidian min-h-screen">
        {children}
      </body>
    </html>
  );
}