"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";

interface HeroPreloadDetail {
  progress: number;
  ready: boolean;
}

export function Preloader() {
  const pathname = usePathname();
  const [complete, setComplete] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const isHome = pathname === "/";

    // On inner pages, keep session-only behavior so navigation stays instant
    if (!isHome && sessionStorage.getItem("asir_preloaded")) {
      setComplete(true);
      return;
    }

    const mountId = requestAnimationFrame(() => setMounted(true));

    let finished = false;
    let targetProgress = 0;
    let displayProgress = 0;
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      if (finished) return;
      finished = true;
      targetProgress = 100;
      displayProgress = 100;
      setProgress(100);
      sessionStorage.setItem("asir_preloaded", "1");

      exitTimer = setTimeout(() => {
        setExiting(true);
        (window as Window & { __asirPreloaderDone?: boolean }).__asirPreloaderDone = true;
        window.dispatchEvent(new CustomEvent("asir:preloader-done"));
        doneTimer = setTimeout(() => {
          setComplete(true);
        }, 650);
      }, 240);
    };

    if (isHome) {
      // Homepage: track REAL video frame preload progress from HeroBannerSlider
      const onHeroPreload = (e: Event) => {
        const detail = (e as CustomEvent<HeroPreloadDetail>).detail;
        if (!detail) return;
        targetProgress = Math.max(targetProgress, detail.progress);
        if (detail.ready) {
          finish();
        }
      };

      window.addEventListener("asir:hero-preload", onHeroPreload);

      // Smoothly interpolate visual bar toward real loaded progress
      const tick = () => {
        if (finished) return;
        displayProgress += (targetProgress - displayProgress) * 0.14;
        const nextVal = Math.min(99, Math.round(displayProgress));
        setProgress((prev) => (nextVal > prev ? nextVal : prev));
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      // Safety fallback so a slow network never traps the user
      safetyTimer = setTimeout(finish, 8000);

      return () => {
        cancelAnimationFrame(mountId);
        cancelAnimationFrame(rafId);
        window.removeEventListener("asir:hero-preload", onHeroPreload);
        if (exitTimer) clearTimeout(exitTimer);
        if (doneTimer) clearTimeout(doneTimer);
        if (safetyTimer) clearTimeout(safetyTimer);
      };
    }

    // Non-home pages: quick eased reveal
    const start = performance.now();
    const duration = 900;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        finish();
      }
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(mountId);
      cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [pathname]);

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
              {String(progress).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
