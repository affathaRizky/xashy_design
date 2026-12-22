import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  Layers,
  PenTool,
  Share2,
  Sparkles,
  Tv,
} from "lucide-react";
import { SERVICES } from "@/lib/studio-data";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  karakter: <Sparkles className="w-5 h-5" />,
  overlay: <Layers className="w-5 h-5" />,
  logo: <PenTool className="w-5 h-5" />,
  social: <Share2 className="w-5 h-5" />,
  "stream-branding": <Tv className="w-5 h-5" />,
  cv: <FileText className="w-5 h-5" />,
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-obsidian overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-hairline">
          <div className="space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-vermilion uppercase">
              01 / Layanan Studio
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[0.95] tracking-[-0.04em] text-bone">
              Apa yang kami kerjakan.
            </h2>
          </div>
          <p className="text-stone text-sm sm:text-base max-w-md leading-relaxed">
            Beragam solusi desain grafis dan visual broadcast dengan standar
            studio, bebas request, dan harga yang tetap bersahabat.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-12">
          {SERVICES.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              id={`service-card-${service.id}`}
              className="group surface-card surface-card-hover rounded-2xl p-7 flex flex-col justify-between min-h-[268px]"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-11 h-11 rounded-xl bg-bone/[0.05] border border-hairline flex items-center justify-center text-bone group-hover:bg-vermilion group-hover:text-obsidian group-hover:border-vermilion transition-all duration-300">
                    {SERVICE_ICONS[service.id]}
                  </div>
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-ash">
                    <span>{service.tag}</span>
                    <span className="text-bone/25">/</span>
                    <span className="text-stone">{service.index}</span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl text-bone tracking-[-0.02em] mb-3 group-hover:text-vermilion transition-colors">
                  {service.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 mt-6 border-t border-hairline">
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-ash uppercase">
                    Mulai dari
                  </span>
                  <span className="font-display font-bold text-base text-bone">
                    {service.priceFrom}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone group-hover:text-bone transition-colors">
                  <span>Detail</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-vermilion" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}