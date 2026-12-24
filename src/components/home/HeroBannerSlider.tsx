"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP, reduceMotion } from "@/lib/animations";

interface HeroSectionSlide {
  id: string;
  index: string;
  label: string;
  /** Folder containing frame_00001.webp ... frame_NNNNN.webp */
  frameBasePath: string;
  frameCount: number;
  /** Shift frame upward (with gentle zoom) to raise the subject in view */
  liftImage?: boolean;
  eyebrow: string;
  eyebrowHighlight: string;
  highlightClass: string;
  accentColor: string;
  titleLines: string[];
  description: string;
  ctaText: string;
  ctaLink: string;
}

const HERO_SLIDES: HeroSectionSlide[] = [
  {
    id: "paints-coatings",
    index: "01",
    label: "Paint",
    frameBasePath: "/video-frames/paint/webp_frames",
    frameCount: 192,
    liftImage: true,
    eyebrow: "Your Trusted Partner for",
    eyebrowHighlight: "Quality Container Solutions",
    highlightClass: "text-[#f97316]",
    accentColor: "#f97316",
    titleLines: ["Premium", "Packaging", "for Paints &", "Coatings"],
    description:
      "Durable, spill-resistant, and high-impact white polypropylene pails engineered for decorative emulsions, primers, and industrial coatings.",
    ctaText: "Explore More",
    ctaLink: "/products?application=paint",
  },
  {
    id: "food-grade",
    index: "02",
    label: "Food",
    frameBasePath: "/video-frames/food/webp_frames",
    frameCount: 192,
    liftImage: true,
    eyebrow: "Your Trusted Partner for",
    eyebrowHighlight: "Quality Container Solutions",
    highlightClass: "text-[#facc15]",
    accentColor: "#facc15",
    titleLines: ["Hygienic &", "Certified", "Food-Grade", "Packaging"],
    description:
      "100% virgin, non-toxic, and airtight containers designed to preserve freshness for dairy, edible oils, honey, confectionery, and bulk ingredients.",
    ctaText: "Explore More",
    ctaLink: "/products?application=food",
  },
  {
    id: "agro-chemicals",
    index: "03",
    label: "Agro",
    frameBasePath: "/video-frames/agro/webp_frames",
    frameCount: 147,
    eyebrow: "Your Trusted Partner for",
    eyebrowHighlight: "Quality Container Solutions",
    highlightClass: "text-[#4ade80]",
    accentColor: "#4ade80",
    titleLines: ["Heavy-Duty", "Packaging", "for Agro &", "Chemicals"],
    description:
      "Chemically-resistant, virgin-grade containers built to safely store and transport fertilizers, crop protection liquids, and micronutrients.",
    ctaText: "Explore More",
    ctaLink: "/products?application=agro",
  },
  {
    id: "lubricants",
    index: "04",
    label: "Lube",
    frameBasePath: "/video-frames/lube/webp_frames",
    frameCount: 240,
    eyebrow: "Your Trusted Partner for",
    eyebrowHighlight: "Quality Container Solutions",
    highlightClass: "text-[#38bdf8]",
    accentColor: "#38bdf8",
    titleLines: ["Industrial-Grade", "Packaging", "for Oils &", "Lubricants"],
    description:
      "High-durability, drop-tested pails engineered for automotive greases, gear oils, engine lubricants, and heavy-duty industrial fluids.",
    ctaText: "Explore More",
    ctaLink: "/products?application=lube",
  },
];

const SLIDE_COUNT = HERO_SLIDES.length;

function getFrameUrl(basePath: string, index: number): string {
  const frameNum = String(index + 1).padStart(5, "0");
  return `${basePath}/frame_${frameNum}.webp`;
}

export function HeroBannerSlider() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);

  // Deduplicated frame cache keyed by frameBasePath (so reused agro/lube only loads once)
  const cacheRef = useRef<Map<string, (HTMLImageElement | null)[]>>(new Map());
  const frameStepRef = useRef<number>(1);
  const activeIndexRef = useRef<number>(0);
  const lastDrawKeyRef = useRef<string>("");
  const currentProgressRef = useRef<number>(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const rafIdRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);

  // Wait for Preloader curtain exit before revealing the first hero text
  useEffect(() => {
    const win = window as Window & { __asirPreloaderDone?: boolean };
    if (win.__asirPreloaderDone) {
      setHeroRevealed(true);
      return;
    }

    const onDone = () => setHeroRevealed(true);
    window.addEventListener("asir:preloader-done", onDone, { once: true });

    // Safety fallback in case Preloader is skipped/absent
    const fallbackTimer = setTimeout(() => setHeroRevealed(true), 8500);

    return () => {
      window.removeEventListener("asir:preloader-done", onDone);
      clearTimeout(fallbackTimer);
    };
  }, []);

  const ensureCacheArray = useCallback((basePath: string, count: number) => {
    let arr = cacheRef.current.get(basePath);
    if (!arr) {
      arr = new Array<HTMLImageElement | null>(count).fill(null);
      cacheRef.current.set(basePath, arr);
    }
    return arr;
  }, []);

  const drawFrame = useCallback(
    (slideIdx: number, frameIdx: number, force = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const slide = HERO_SLIDES[slideIdx];
      if (!slide) return;

      const clampedIdx = Math.max(0, Math.min(slide.frameCount - 1, frameIdx));
      const drawKey = `${slide.frameBasePath}:${clampedIdx}`;
      if (!force && drawKey === lastDrawKeyRef.current) return;

      const images = cacheRef.current.get(slide.frameBasePath);
      if (!images) return;

      // Pick exact frame or fallback to nearest loaded frame
      let img = images[clampedIdx];
      let usedExact = Boolean(img && img.complete && img.naturalWidth > 0);
      if (!usedExact) {
        for (let i = clampedIdx - 1; i >= 0; i--) {
          const candidate = images[i];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
        if (!img || !img.complete || img.naturalWidth === 0) {
          for (let i = clampedIdx + 1; i < slide.frameCount; i++) {
            const candidate = images[i];
            if (candidate && candidate.complete && candidate.naturalWidth > 0) {
              img = candidate;
              break;
            }
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;

      const baseScale = Math.max(cw / iw, ch / ih);
      const scale = slide.liftImage ? baseScale * 1.08 : baseScale;
      const dw = Math.round(iw * scale);
      const dh = Math.round(ih * scale);
      const dx = Math.round((cw - dw) / 2);
      const dy = Math.round(slide.liftImage ? ch - dh : (ch - dh) / 2);

      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, iw, ih, dx, dy, dw, dh);

      // Only memoize the key when the exact target frame was drawn so fallbacks always upgrade
      lastDrawKeyRef.current = usedExact ? drawKey : "";
    },
    []
  );

  const renderFromProgress = useCallback(
    (progress: number, force = false) => {
      const clamped = Math.max(0, Math.min(1, progress));
      currentProgressRef.current = clamped;

      const scaled = clamped * SLIDE_COUNT;
      const slideIdx = Math.min(SLIDE_COUNT - 1, Math.floor(scaled));
      const localProgress =
        slideIdx === SLIDE_COUNT - 1 && clamped >= 1 ? 1 : scaled - slideIdx;
      const slide = HERO_SLIDES[slideIdx];
      const frameIdx = Math.floor(localProgress * (slide.frameCount - 1));

      drawFrame(slideIdx, frameIdx, force);

      // Update slim architectural progress bars directly (zero React re-render overhead)
      progressBarRefs.current.forEach((bar, idx) => {
        if (!bar) return;
        let fill = 0;
        if (idx < slideIdx) fill = 1;
        else if (idx === slideIdx) fill = localProgress;
        bar.style.transform = `scaleX(${fill})`;
      });

      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = clamped > 0.04 ? "0" : "1";
      }

      if (slideIdx !== activeIndexRef.current) {
        activeIndexRef.current = slideIdx;
        setActiveIndex(slideIdx);
      }
    },
    [drawFrame]
  );

  // Resize canvas cleanly to match viewport * DPR (capped at 2)
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    renderFromProgress(currentProgressRef.current, true);
  }, [renderFromProgress]);

  // Progressive background preloader (deduplicated by frameBasePath)
  useEffect(() => {
    let isMounted = true;

    // On mobile & tablet (< 1024px), load every 2nd frame to halve download size & RAM usage
    const isMobileOrTablet = window.innerWidth < 1024;
    const step = isMobileOrTablet ? 2 : 1;
    frameStepRef.current = step;

    // Collect unique sequences in display order
    const seen = new Set<string>();
    const uniqueSequences: { basePath: string; count: number }[] = [];
    for (const s of HERO_SLIDES) {
      if (!seen.has(s.frameBasePath)) {
        seen.add(s.frameBasePath);
        uniqueSequences.push({ basePath: s.frameBasePath, count: s.frameCount });
        ensureCacheArray(s.frameBasePath, s.frameCount);
      }
    }

    const loadSingle = (basePath: string, index: number): Promise<void> =>
      new Promise((resolve) => {
        const arr = cacheRef.current.get(basePath);
        if (!isMounted || !arr || arr[index]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.src = getFrameUrl(basePath, index);
        img.onload = async () => {
          if (!isMounted) return;
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Ignore decode errors; fallback checks naturalWidth on draw
          }
          if (!isMounted) return;
          arr[index] = img;
          resolve();
        };
        img.onerror = () => resolve();
      });

    const run = async () => {
      const emitPreload = (progress: number, ready: boolean) => {
        if (typeof window === "undefined") return;
        window.dispatchEvent(
          new CustomEvent("asir:hero-preload", {
            detail: { progress: Math.min(100, Math.round(progress)), ready },
          })
        );
      };

      // Step A: Load frame 0 of every unique sequence immediately and paint
      await Promise.all(uniqueSequences.map((seq) => loadSingle(seq.basePath, 0)));
      if (!isMounted) return;
      setFirstFrameReady(true);
      resizeCanvas();
      emitPreload(8, false);

      // Build ordered queue:
      // 1) Critical frames (first 24 of Paint + every 6th anchor of all 4 sequences) -> drives preloader
      // 2) Remaining intermediate frames -> loads quietly in background after preloader completes
      const criticalQueue: { basePath: string; index: number }[] = [];
      const criticalSet = new Set<string>();
      const addCritical = (basePath: string, index: number) => {
        const key = `${basePath}:${index}`;
        if (index === 0 || criticalSet.has(key)) return;
        criticalSet.add(key);
        criticalQueue.push({ basePath, index });
      };

      const firstSeq = uniqueSequences[0];
      if (firstSeq) {
        for (let i = step; i < Math.min(24, firstSeq.count); i += step) {
          addCritical(firstSeq.basePath, i);
        }
      }
      for (const seq of uniqueSequences) {
        for (let i = 6; i < seq.count; i += 6) {
          addCritical(seq.basePath, i);
        }
      }

      const bgQueue: { basePath: string; index: number }[] = [];
      for (const seq of uniqueSequences) {
        for (let i = step; i < seq.count; i += step) {
          const key = `${seq.basePath}:${i}`;
          if (!criticalSet.has(key)) {
            bgQueue.push({ basePath: seq.basePath, index: i });
          }
        }
      }

      // Load critical frames with concurrency 8 and report real progress to Preloader
      let criticalDone = 0;
      let criticalCursor = 0;
      const totalCritical = Math.max(1, criticalQueue.length);
      const criticalWorker = async () => {
        while (isMounted && criticalCursor < criticalQueue.length) {
          const item = criticalQueue[criticalCursor++];
          const arr = cacheRef.current.get(item.basePath);
          if (!arr || arr[item.index]) {
            criticalDone++;
            continue;
          }
          await loadSingle(item.basePath, item.index);
          criticalDone++;
          emitPreload(8 + (criticalDone / totalCritical) * 92, false);
        }
      };
      await Promise.all(Array.from({ length: 8 }, () => criticalWorker()));
      if (!isMounted) return;
      renderFromProgress(currentProgressRef.current, true);
      emitPreload(100, true);

      // Load remaining intermediate frames quietly in background (concurrency 6)
      let bgCursor = 0;
      const bgWorker = async () => {
        while (isMounted && bgCursor < bgQueue.length) {
          const item = bgQueue[bgCursor++];
          const arr = cacheRef.current.get(item.basePath);
          if (!arr || arr[item.index]) continue;
          await loadSingle(item.basePath, item.index);
        }
      };
      await Promise.all(Array.from({ length: 6 }, () => bgWorker()));
    };

    run();
    const onResize = () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(resizeCanvas);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && stickyRef.current) {
      ro = new ResizeObserver(() => {
        if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = requestAnimationFrame(resizeCanvas);
      });
      ro.observe(stickyRef.current);
    }

    return () => {
      isMounted = false;
      window.removeEventListener("resize", onResize);
      if (ro) ro.disconnect();
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, [ensureCacheArray, renderFromProgress, resizeCanvas]);

  // Pin hero section & scrub frames with ScrollTrigger
  useGSAP(
    () => {
      if (!sectionRef.current) return;

      if (reduceMotion()) {
        renderFromProgress(0, true);
        return;
      }

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stickyRef.current,
        pinSpacing: false,
        pinType: "fixed",
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => {
          renderFromProgress(self.progress);
        },
      });

      scrollTriggerRef.current = st;

      return () => {
        st.kill();
        scrollTriggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [renderFromProgress] }
  );

  // Masked line-by-line typography reveal when active section changes
  useGSAP(
    () => {
      if (reduceMotion()) {
        textSlideRefs.current.forEach((el, idx) => {
          if (!el) return;
          gsap.set(el, {
            opacity: idx === activeIndex ? 1 : 0,
            zIndex: idx === activeIndex ? 10 : 0,
          });
          el.querySelectorAll(".hero-line").forEach((line) => {
            gsap.set(line, { y: "0%", opacity: 1 });
          });
        });
        return;
      }

      textSlideRefs.current.forEach((el, idx) => {
        if (!el) return;
        const lines = el.querySelectorAll(".hero-line");
        gsap.killTweensOf(lines);
        gsap.killTweensOf(el);

        if (idx === activeIndex) {
          if (idx === 0 && !heroRevealed) {
            gsap.set(el, { opacity: 1, zIndex: 10 });
            gsap.set(lines, { y: "120%", opacity: 0 });
            return;
          }
          gsap.set(el, { opacity: 1, zIndex: 10 });
          gsap.fromTo(
            lines,
            { y: "120%", opacity: 0 },
            {
              y: "0%",
              opacity: 1,
              duration: 0.8,
              stagger: 0.085,
              delay: idx === 0 ? 0.18 : 0.14,
              ease: "expo.out",
              clearProps: "transform",
            }
          );
        } else {
          gsap.to(lines, {
            y: "-110%",
            opacity: 0,
            duration: 0.24,
            stagger: 0.02,
            ease: "power2.in",
          });
          gsap.to(el, {
            opacity: 0,
            zIndex: 0,
            duration: 0.24,
            ease: "power2.in",
          });
        }
      });
    },
    { scope: sectionRef, dependencies: [activeIndex, heroRevealed] }
  );

  const jumpToSlide = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetProgress = (idx + 0.02) / SLIDE_COUNT;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const currentSlide = HERO_SLIDES[activeIndex];
  const isRightAligned = activeIndex % 2 === 1;

  return (
    <section
      ref={sectionRef}
      aria-label="Featured Industrial Container Solutions"
      className="relative w-full h-[680vh] bg-[#060d18] select-none"
    >
      <div
        ref={stickyRef}
        className="w-full h-screen min-h-[620px] overflow-hidden bg-[#060d18]"
      >
      {/* Full-bleed Canvas for On-Scroll Video Frame Scrubbing */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full block [transform:translate3d(0,0,0)] will-change-transform transition-opacity duration-500 ${
          firstFrameReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Fallback initial frame image for instant first paint before canvas hydrates */}
      {!firstFrameReady && (
        <img
          src={getFrameUrl(HERO_SLIDES[0].frameBasePath, 0)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      )}

      {/* Mobile/Tablet balanced gradient overlay: keeps text readable while video stays clear */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060d18]/70 via-[#060d18]/30 to-[#060d18]/10 lg:hidden"
      />

      {/* Atmospheric gradient scrim — flips left/right smoothly with active slide */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 bg-gradient-to-r from-[#060d18]/90 via-[#060d18]/50 to-transparent lg:from-[#060d18]/85 lg:via-[#060d18]/35 lg:to-transparent ${
          isRightAligned ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 bg-gradient-to-l from-[#060d18]/90 via-[#060d18]/50 to-transparent lg:from-[#060d18]/85 lg:via-[#060d18]/35 lg:to-transparent ${
          isRightAligned ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#060d18]/85 via-[#060d18]/30 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-10 h-full w-full flex flex-col justify-between pt-[96px] sm:pt-[110px] pb-8 sm:pb-10 px-5 sm:px-8 lg:px-[4vw]">
        {/* Main Typography Stack (Alternates Left / Right: 1=L, 2=R, 3=L, 4=R) */}
        <div
          className={`my-auto w-full max-w-[560px] lg:max-w-[38vw] ${
            isRightAligned ? "ml-auto text-right" : "mr-auto text-left"
          }`}
        >
          <div className="relative min-h-[260px] sm:min-h-[300px] lg:min-h-[19vw]">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const slideRight = idx % 2 === 1;
              return (
                <div
                  key={slide.id}
                  ref={(el) => {
                    textSlideRefs.current[idx] = el;
                  }}
                  className={`${
                    isActive
                      ? "relative z-10 pointer-events-auto"
                      : "absolute inset-0 z-0 pointer-events-none"
                  }`}
                  style={{ opacity: idx === 0 ? 1 : 0 }}
                >
                  {/* Eyebrow */}
                  <div className="overflow-hidden py-1 -my-1">
                    <div
                      className={`hero-line flex items-center gap-1.5 flex-wrap ${
                        slideRight ? "justify-end" : "justify-start"
                      }`}
                    >
                      <span className="font-sans text-[12px] sm:text-[13px] lg:text-[0.95vw] font-semibold text-white/90">
                        {slide.eyebrow}
                      </span>
                      <span
                        className={`font-sans text-[12px] sm:text-[13px] lg:text-[0.95vw] font-bold ${slide.highlightClass}`}
                      >
                        {slide.eyebrowHighlight}
                      </span>
                    </div>
                  </div>

                  {/* Main Heading */}
                  <h1 className="mt-2.5 sm:mt-3 lg:mt-[0.8vw] font-display font-bold tracking-tight text-white leading-[1.12] text-[2.3rem] sm:text-[2.9rem] md:text-[3.3rem] lg:text-[3.6vw] xl:text-[3.9vw] drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)]">
                    {slide.titleLines.map((line, lIdx) => (
                      <div key={lIdx} className="overflow-hidden py-[0.12em] -my-[0.12em]">
                        <span className="hero-line block">{line}</span>
                      </div>
                    ))}
                  </h1>

                  {/* Description */}
                  <div className="overflow-hidden mt-3 sm:mt-4 lg:mt-[1.1vw] py-1 -my-1">
                    <p
                      className={`hero-line font-sans text-white/85 font-normal leading-[1.6] text-[13.5px] sm:text-[14.5px] lg:text-[1vw] max-w-[440px] lg:max-w-[32vw] drop-shadow-xs ${
                        slideRight ? "ml-auto" : "mr-auto"
                      }`}
                    >
                      {slide.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div
            className={`mt-5 sm:mt-6 lg:mt-[1.4vw] relative z-20 flex ${
              isRightAligned ? "justify-end" : "justify-start"
            }`}
          >
            <Link
              href={currentSlide.ctaLink}
              style={{ backgroundColor: currentSlide.accentColor }}
              className="inline-flex h-11 lg:h-[2.9vw] items-center justify-center rounded-[10px] lg:rounded-[0.55vw] px-7 lg:px-[1.9vw] font-sans font-bold text-[13.5px] sm:text-[14px] lg:text-[0.98vw] text-[#060d18] shadow-[0_6px_22px_rgba(0,0,0,0.3)] transition-[background-color,transform,filter] duration-500 hover:brightness-110 hover:scale-[1.03] active:scale-[0.98]"
              aria-label={`Explore ${currentSlide.titleLines.join(" ")}`}
            >
              {currentSlide.ctaText}
            </Link>
          </div>
        </div>

        {/* Scroll cue (fades out once user starts scrolling) */}
        <div className="flex items-center justify-end w-full">
          <div
            ref={scrollCueRef}
            className="hidden sm:flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-white/70 transition-opacity duration-300 shrink-0"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden />
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
