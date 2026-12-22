"use client";

import { useEffect, useState, useCallback, useRef } from "react";

const DISCIPLINES = [
  "OVERLAY LIVE STREAM",
  "KARAKTER ANIMASI",
  "LOGO & BRAND SYSTEM",
  "SOCIAL MEDIA DESIGN",
];

// Persist only in memory so fresh visits & reloads replay the splash,
// while internal route transitions stay snappy.
let hasPlayedOnce = false;

export default function SplashScreen() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">(() =>
    hasPlayedOnce ? "done" : "visible"
  );
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const rafRef = useRef<number | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
  }, []);

  const triggerExit = useCallback(() => {
    clearTimers();
    hasPlayedOnce = true;
    setProgress(100);
    if (barRef.current) {
      barRef.current.style.transform = "scaleX(1)";
    }
    setPhase("exiting");
    document.body.style.overflow = "";
    doneTimerRef.current = setTimeout(() => {
      setPhase("done");
    }, 950);
  }, [clearTimers]);

  const startSequence = useCallback(() => {
    clearTimers();
    setProgress(0);
    setWordIndex(0);
    if (barRef.current) {
      barRef.current.style.transform = "scaleX(0)";
    }
    setPhase("visible");
    setCycleKey((k) => k + 1);
    document.body.style.overflow = "hidden";

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      exitTimerRef.current = setTimeout(() => triggerExit(), 250);
      return;
    }

    const duration = 3600;
    const startTime = performance.now();
    let lastValue = 0;
    let lastWordIndex = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Balanced linear + gentle sine ease-in-out so digits count
      // smoothly 0, 1, 2, 3... up to 100 without rushing past early numbers
      const sineEase = 0.5 - 0.5 * Math.cos(Math.PI * t);
      const eased = 0.7 * t + 0.3 * sineEase;
      const exactProgress = eased * 100;
      const value = t >= 1 ? 100 : Math.floor(exactProgress);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }

      if (value !== lastValue) {
        lastValue = value;
        setProgress(value);
      }

      const nextWordIndex =
        exactProgress < 25 ? 0 : exactProgress < 50 ? 1 : exactProgress < 75 ? 2 : 3;
      if (nextWordIndex !== lastWordIndex) {
        lastWordIndex = nextWordIndex;
        setWordIndex(nextWordIndex);
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        exitTimerRef.current = setTimeout(() => {
          triggerExit();
        }, 450);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [clearTimers, triggerExit]);

  useEffect(() => {
    if (!hasPlayedOnce) {
      const initFrame = requestAnimationFrame(() => startSequence());
      return () => {
        cancelAnimationFrame(initFrame);
        clearTimers();
        document.body.style.overflow = "";
      };
    }

    return () => {
      clearTimers();
      document.body.style.overflow = "";
    };
  }, [startSequence, clearTimers]);

  useEffect(() => {
    const handleReplay = () => {
      hasPlayedOnce = false;
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      startSequence();
    };
    window.addEventListener("xashy:replay-splash", handleReplay);
    return () => window.removeEventListener("xashy:replay-splash", handleReplay);
  }, [startSequence]);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      key={cycleKey}
      role="status"
      aria-label="Memuat XashyDesign Studio"
      className={`fixed inset-0 z-[120] overflow-hidden ${
        isExiting ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Split Architectural Shutter Panels */}
      <div
        className="absolute inset-x-0 top-0 h-1/2 bg-[#060708] transition-transform duration-[850ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isExiting ? "translateY(-102%)" : "translateY(0%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060708] transition-transform duration-[850ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{
          transform: isExiting ? "translateY(102%)" : "translateY(0%)",
        }}
      />

      {/* Seam hairline accent that flashes open */}
      <div
        className="absolute left-0 right-0 top-1/2 h-px bg-ice/80 -translate-y-1/2 transition-all duration-500 ease-out"
        style={{
          transform: isExiting ? "scaleX(1)" : "scaleX(0)",
          opacity: isExiting ? 0 : 0.85,
        }}
      />

      {/* Foreground Content Layer */}
      <div
        className={`relative z-10 flex flex-col justify-between h-full w-full px-6 py-7 sm:px-10 sm:py-9 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "opacity-0 scale-[0.96]" : "opacity-100 scale-100"
        }`}
      >
        {/* Top Bar with Artboard Metadata & Skip Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] sm:text-xs tracking-[0.2em] text-stone uppercase">
            <span className="inline-block w-2 h-2 rounded-full bg-ice" />
            <span>XASHY / EST. 2026</span>
          </div>
          <button
            id="splash-skip-btn"
            type="button"
            onClick={triggerExit}
            className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-stone hover:text-bone px-3 py-1.5 rounded-full border border-hairline hover:border-hairline-strong transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>

        {/* Center Artboard Focal Stage */}
        <div className="relative flex flex-col items-center justify-center my-auto py-8">
          {/* Designer Crop / Registration Corner Marks */}
          <div className="absolute -inset-x-2 sm:inset-x-10 lg:inset-x-24 -inset-y-8 pointer-events-none">
            <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-bone/25" />
            <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-bone/25" />
            <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-bone/25" />
            <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-bone/25" />
          </div>

          {/* Animated Monogram Mark */}
          <div className="mb-7 sm:mb-9">
            <svg
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-16 h-16 sm:w-20 sm:h-20"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="4"
                width="72"
                height="72"
                rx="16"
                fill="#0f1317"
                stroke="#edf2f6"
                strokeOpacity="0.34"
                strokeWidth="1.5"
              />
              <path
                d="M22 22L58 58"
                stroke="#edf2f6"
                strokeWidth="6.5"
                strokeLinecap="round"
                className="splash-stroke-1"
              />
              <path
                d="M58 22L22 58"
                stroke="#7dd3fc"
                strokeWidth="6.5"
                strokeLinecap="round"
                className="splash-stroke-2"
              />
              <circle cx="40" cy="40" r="4" fill="#0f1317" />
            </svg>
          </div>

          {/* Masked Kinetic Wordmark */}
          <div className="text-center select-none">
            <div className="overflow-hidden leading-none">
              <p
                className="splash-word-rise font-display font-extrabold text-[clamp(2.8rem,10vw,6.8rem)] tracking-[-0.04em] text-chrome leading-[0.95]"
                style={{ animationDelay: "0.28s" }}
              >
                XASHY
              </p>
            </div>
            <div className="overflow-hidden leading-none mt-1">
              <p
                className="splash-word-rise font-display font-extrabold text-[clamp(2.8rem,10vw,6.8rem)] tracking-[-0.04em] leading-[0.95] flex items-baseline justify-center"
                style={{ animationDelay: "0.42s" }}
              >
                <span className="text-stone/90">DESIGN</span>
                <span className="text-ice ml-1">.</span>
              </p>
            </div>
          </div>

          {/* Rotating Studio Discipline Caption */}
          <div className="mt-7 h-6 flex items-center justify-center overflow-hidden">
            <p
              key={wordIndex}
              className="font-mono-tech text-[11px] sm:text-xs tracking-[0.28em] text-stone uppercase animate-[fade-up-soft_0.35s_ease-out_forwards]"
            >
              {DISCIPLINES[wordIndex]}
            </p>
          </div>
        </div>

        {/* Bottom Progress Telemetry */}
        <div className="space-y-4">
          <div className="flex items-end justify-between">
            <p className="font-mono-tech text-[11px] sm:text-xs tracking-[0.16em] text-ash uppercase hidden sm:block">
              Good Design, Good Impact.
            </p>
            <p className="font-mono-tech text-[11px] tracking-[0.16em] text-ash uppercase sm:hidden">
              Creative Studio
            </p>
            <div className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-bone leading-none tabular-nums">
              {String(progress).padStart(3, "0")}
              <span className="text-ice text-lg sm:text-2xl ml-0.5">%</span>
            </div>
          </div>

          {/* Progress Rail */}
          <div className="relative h-[2px] w-full bg-bone/10 overflow-hidden rounded-full">
            <div
              ref={barRef}
              className="absolute inset-0 bg-ice origin-left will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
