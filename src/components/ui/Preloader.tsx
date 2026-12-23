"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";

export function Preloader() {
  const [complete, setComplete] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Only show the preloader on initial page load / session
    const hasLoaded = sessionStorage.getItem("asir_preloaded");
    if (hasLoaded) {
      setComplete(true);
      return;
    }

    const mountId = requestAnimationFrame(() => setMounted(true));

    const start = performance.now();
    const duration = 1100; // ms
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeOutCubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        exitTimer = setTimeout(() => {
          setExiting(true);
          doneTimer = setTimeout(() => {
            setComplete(true);
            sessionStorage.setItem("asir_preloaded", "1");
          }, 650);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(mountId);
      cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, []);

  if (complete) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white text-charcoal transition-[transform,opacity] duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
        exiting ? "-translate-y-full opacity-95 pointer-events-none" : "translate-y-0 opacity-100"
      }`}
    >
      <div
        className={`flex flex-col items-center transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exiting ? "-translate-y-4 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        {/* Brand Logo with subtle masked rise */}
        <div className="overflow-hidden mb-7 px-2">
          <div
            className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              mounted ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <Logo tone="dark" imageClassName="!h-14 sm:!h-16 md:!h-[72px]" />
          </div>
        </div>

        {/* Hairline Progress Bar + Crisp Counter */}
        <div
          className={`flex w-52 sm:w-60 flex-col gap-2.5 transition-opacity duration-500 delay-100 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-[2px] w-full overflow-hidden bg-slate-200/80">
            <div
              className="h-full w-full origin-left bg-brand transition-transform duration-150 ease-out will-change-transform"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-charcoal/45 uppercase">
            <span>Loading</span>
            <span className="tabular-nums font-medium text-charcoal/65">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
