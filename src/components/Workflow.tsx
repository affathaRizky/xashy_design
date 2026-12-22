import { WORKFLOW_STEPS } from "@/lib/studio-data";

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="relative py-24 sm:py-28 bg-obsidian-soft border-t border-hairline overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Title */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-vermilion uppercase">
              02 / Alur Kerja
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.98] tracking-[-0.04em] text-bone">
              Simpel, jelas, tanpa ribet.
            </h2>
            <p className="text-stone text-sm sm:text-base leading-relaxed">
              Setiap pesanan dikerjakan dengan komunikasi santai namun terstruktur
              agar hasilnya tepat sasaran.
            </p>
          </div>

          {/* Right Numbered Steps */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative pt-6 border-t border-hairline group"
              >
                <span className="font-mono-tech text-xs text-vermilion tracking-[0.18em]">
                  STEP {item.step}
                </span>
                <h3 className="font-display font-bold text-xl text-bone tracking-[-0.02em] mt-3 mb-2.5 group-hover:text-vermilion transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
