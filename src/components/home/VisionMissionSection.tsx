"use client";

import { useRef, type ComponentType } from "react";
import { gsap, ScrollTrigger, useGSAP, reduceMotion } from "@/lib/animations";
import { Reveal } from "@/components/motion/Reveal";
import { WavyHighlight } from "@/components/ui/WavyHighlight";

type Props = {
  index?: string;
};

type AnimatedSvgIconProps = {
  className?: string;
};

function VisionBulbIcon({ className }: AnimatedSvgIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Radiating rays */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <line x1="12" y1="1.8" x2="12" y2="3.6">
          <animate attributeName="opacity" values="0.25;1;0.25" dur="1.8s" repeatCount="indefinite" begin="0s" />
        </line>
        <line x1="4.8" y1="4.8" x2="6.1" y2="6.1">
          <animate attributeName="opacity" values="0.25;1;0.25" dur="1.8s" repeatCount="indefinite" begin="0.3s" />
        </line>
        <line x1="19.2" y1="4.8" x2="17.9" y2="6.1">
          <animate attributeName="opacity" values="0.25;1;0.25" dur="1.8s" repeatCount="indefinite" begin="0.3s" />
        </line>
        <line x1="2.2" y1="10.5" x2="4" y2="10.5">
          <animate attributeName="opacity" values="0.25;1;0.25" dur="1.8s" repeatCount="indefinite" begin="0.6s" />
        </line>
        <line x1="20" y1="10.5" x2="21.8" y2="10.5">
          <animate attributeName="opacity" values="0.25;1;0.25" dur="1.8s" repeatCount="indefinite" begin="0.6s" />
        </line>
      </g>
      {/* Bulb body */}
      <path
        d="M9.5 16.5C9.5 14.8 7 13.5 7 10.5a5 5 0 0 1 10 0c0 3-2.5 4.3-2.5 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Glowing inner filament */}
      <path d="M10.5 11.5L12 9.5L13.5 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="1.6s" repeatCount="indefinite" />
      </path>
      {/* Base */}
      <line x1="9.5" y1="18.8" x2="14.5" y2="18.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <line x1="10.5" y1="21.2" x2="13.5" y2="21.2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

function MissionSearchIcon({ className }: AnimatedSvgIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; 1.2 -0.8; -1 0.8; 0 0"
          dur="2.8s"
          repeatCount="indefinite"
        />
        <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="2.1" />
        <line x1="15.1" y1="15.1" x2="20" y2="20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        {/* Pulsing scan ring inside lens */}
        <circle cx="10.5" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.4" opacity="0.7">
          <animate attributeName="r" values="1.5;3.8;1.5" dur="2.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.95;0.15;0.95" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}

function ValuesChartIcon({ className }: AnimatedSvgIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Axes */}
      <path d="M4 5v14h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Animated rising bars */}
      <rect x="7.5" y="12" width="2.6" height="5.5" rx="0.8" fill="currentColor">
        <animate attributeName="height" values="3.5;7.5;3.5" dur="1.8s" repeatCount="indefinite" begin="0s" />
        <animate attributeName="y" values="14;10;14" dur="1.8s" repeatCount="indefinite" begin="0s" />
      </rect>
      <rect x="11.8" y="8.5" width="2.6" height="9" rx="0.8" fill="currentColor">
        <animate attributeName="height" values="5.5;11;5.5" dur="1.8s" repeatCount="indefinite" begin="0.28s" />
        <animate attributeName="y" values="12;6.5;12" dur="1.8s" repeatCount="indefinite" begin="0.28s" />
      </rect>
      <rect x="16.1" y="10.5" width="2.6" height="7" rx="0.8" fill="currentColor">
        <animate attributeName="height" values="4.5;9.5;4.5" dur="1.8s" repeatCount="indefinite" begin="0.56s" />
        <animate attributeName="y" values="13;8;13" dur="1.8s" repeatCount="indefinite" begin="0.56s" />
      </rect>
    </svg>
  );
}

interface InfographicNode {
  step: string;
  title: string;
  subtitle: string;
  desc: string;
  icon: ComponentType<AnimatedSvgIconProps>;
  color: string;
  arcDir: "top" | "bottom";
}

const infographicNodes: InfographicNode[] = [
  {
    step: "01",
    title: "Our Vision",
    subtitle: "Pioneering Innovation",
    desc: "To be a globally trusted partner for rigid packaging solutions, pioneering sustainable mould technology and high-performance industrial containers.",
    icon: VisionBulbIcon,
    color: "#ea5a37", // Coral / Terracotta Orange
    arcDir: "top",
  },
  {
    step: "02",
    title: "Our Mission",
    subtitle: "Certified Quality",
    desc: "Delivering certified, high-grade, 100% leak-proof containers manufactured with virgin food-grade PP to ensure complete client satisfaction and safety.",
    icon: MissionSearchIcon,
    color: "#00a89d", // Cyan / Teal
    arcDir: "bottom",
  },
  {
    step: "03",
    title: "Core Values",
    subtitle: "Foundational Excellence",
    desc: "Built on micron-level moulding precision, sustainable polymer stewardship, agile reliability, and enduring customer trust.",
    icon: ValuesChartIcon,
    color: "#f5a623", // Amber / Warm Gold
    arcDir: "top",
  },
];

function ShieldBadge({
  color,
  icon: IconComponent,
  className = "-top-[16px] sm:-top-[20px] xl:-top-[5px]",
}: {
  color: string;
  icon: ComponentType<AnimatedSvgIconProps>;
  className?: string;
}) {
  return (
    <div className={`vm-badge absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none ${className}`}>
      <div className="relative w-[36px] h-[46px] sm:w-[44px] sm:h-[56px] xl:w-[3.45vw] xl:h-[4.4vw] flex items-center justify-center">
        <svg viewBox="0 0 52 66" className="w-full h-full drop-shadow-xs" fill="none">
          <path
            d="M0 6 A58 58 0 0 1 52 6 V38 C52 50 26 64 26 64 C26 64 0 50 0 38 Z"
            fill={color}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pb-[18%] text-white transition-transform duration-300 group-hover:scale-110">
          <IconComponent className="w-[23px] h-[23px] sm:w-[28px] sm:h-[28px] xl:w-[2.2vw] xl:h-[2.2vw]" />
        </div>
      </div>
    </div>
  );
}

export function VisionMissionSection({ index = "06" }: Props) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root || reduceMotion()) return;

      const animateWaveGroup = (group: HTMLElement) => {
        const paths = gsap.utils.toArray<SVGPathElement>(".vm-wave-path", group);
        const dots = gsap.utils.toArray<SVGCircleElement>(".vm-wave-dot", group);
        const halos = gsap.utils.toArray<SVGCircleElement>(".vm-halo", group);
        const nodes = gsap.utils.toArray<HTMLElement>(".vm-node", group);

        // Prepare each wave path for stroke-draw reveal
        paths.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
        });

        gsap.set(dots, { scale: 0, transformOrigin: "center center", opacity: 0 });
        gsap.set(halos, { scale: 0.85, transformOrigin: "center center", opacity: 0 });
        gsap.set(nodes, { scale: 0.72, opacity: 0, y: 24 });

        nodes.forEach((node) => {
          const badge = node.querySelector(".vm-badge");
          const title = node.querySelector(".vm-title");
          const subtitle = node.querySelector(".vm-subtitle");
          const desc = node.querySelector(".vm-desc");
          if (badge) gsap.set(badge, { scale: 0, y: -18, opacity: 0 });
          if (title) gsap.set(title, { y: 18, opacity: 0 });
          if (subtitle) gsap.set(subtitle, { y: 14, opacity: 0 });
          if (desc) gsap.set(desc, { y: 16, opacity: 0 });
        });

        const tl = gsap.timeline({ paused: true });

        // 1. Halo rings subtly expand
        if (halos.length) {
          tl.to(halos, {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
          }, 0);
        }

        // 2. Start dot pops in
        if (dots[0]) {
          tl.to(dots[0], {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "back.out(2)",
          }, 0.05);
        }
        if (dots[1]) {
          tl.to(dots[1], {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: "back.out(2)",
          }, 0.05);
        }

        // 3. Sequential wave paths draw smoothly across (Coral -> Teal -> Amber)
        paths.forEach((path, idx) => {
          tl.to(
            path,
            {
              strokeDashoffset: 0,
              duration: 0.65,
              ease: "power2.inOut",
            },
            0.12 + idx * 0.42,
          );
        });

        // 4. End terminal dot pops in when the last arc finishes
        dots.slice(2).forEach((dot) => {
          tl.to(
            dot,
            {
              scale: 1,
              opacity: 1,
              duration: 0.3,
              ease: "back.out(2)",
            },
            0.12 + (paths.length - 1) * 0.42 + 0.55,
          );
        });

        // 5. Each circular node + inner badge, title, subtitle, desc animate in sequence
        nodes.forEach((node, idx) => {
          const baseTime = 0.2 + idx * 0.38;
          const badge = node.querySelector(".vm-badge");
          const title = node.querySelector(".vm-title");
          const subtitle = node.querySelector(".vm-subtitle");
          const desc = node.querySelector(".vm-desc");

          tl.to(
            node,
            {
              scale: 1,
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "back.out(1.4)",
            },
            baseTime,
          );

          if (badge) {
            tl.to(
              badge,
              {
                scale: 1,
                y: 0,
                opacity: 1,
                duration: 0.45,
                ease: "back.out(2)",
              },
              baseTime + 0.16,
            );
          }

          if (title) {
            tl.to(
              title,
              {
                y: 0,
                opacity: 1,
                duration: 0.45,
                ease: "power3.out",
              },
              baseTime + 0.24,
            );
          }

          if (subtitle) {
            tl.to(
              subtitle,
              {
                y: 0,
                opacity: 1,
                duration: 0.4,
                ease: "power3.out",
              },
              baseTime + 0.32,
            );
          }

          if (desc) {
            tl.to(
              desc,
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power3.out",
              },
              baseTime + 0.4,
            );
          }
        });

        ScrollTrigger.create({
          trigger: group,
          start: "top 86%",
          end: "bottom 12%",
          invalidateOnRefresh: true,
          onEnter: () => tl.restart(true),
          onEnterBack: () => tl.restart(true),
          onLeave: () => tl.pause(0),
          onLeaveBack: () => tl.pause(0),
        });
      };

      const groups = gsap.utils.toArray<HTMLElement>(".vm-wave-group", root);
      groups.forEach(animateWaveGroup);
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-white pt-8 pb-4 lg:pt-[2.5vw] lg:pb-[1.5vw] border-b border-slate-100/80">
      <div className="shell relative z-10 max-w-[1440px] lg:max-w-[92vw] px-5 sm:px-8 lg:px-[4vw]">

        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-[2vw]">
          <h2 className="font-display text-[2.4rem] sm:text-[3.1rem] lg:text-[3.3vw] font-bold tracking-tight text-slate-900 leading-[1.08]">
            Our Mission, Vision & <WavyHighlight dot={false}>Core Values</WavyHighlight>
          </h2>
        </Reveal>

        {/* 1. DESKTOP VIEW: Continuous Undulating Smooth Wave with Reduced Inter-Circle Gap (xl and up) */}
        <div className="hidden xl:block">
          <div className="vm-wave-group relative w-full max-w-[1140px] xl:max-w-[76vw] mx-auto pt-1 pb-0">
            
            {/* Desktop SVG: viewBox="0 60 1140 380", Centers at 190, 570, 950, Y=250, Curve Radius 180 (Card R=140, Equal Gap=40px) */}
            <svg
              viewBox="0 60 1140 380"
              className="w-full h-auto block select-none pointer-events-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Concentric guide halo rings around each circle */}
              <circle className="vm-halo" cx="190" cy="250" r="160" stroke="#f1f5f9" strokeWidth="1" />
              <circle className="vm-halo" cx="950" cy="250" r="160" stroke="#f1f5f9" strokeWidth="1" />

              {/* Node 1: Coral Arc (Loops Over Top with 40px Equal Gap) + Glides to Midpoint (380, 250) */}
              <path
                className="vm-wave-path"
                d="M 42.6 353.2 A 180 180 0 1 1 360.5 192.4 L 380.0 250.0"
                stroke="#ea5a37"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Node 1 Terminal Dot (Bottom-Left) */}
              <circle className="vm-wave-dot" cx="42.6" cy="353.2" r="7" fill="#ea5a37" />
              <circle className="vm-wave-dot" cx="42.6" cy="353.2" r="3.5" fill="#ffffff" />

              {/* Node 2: Teal Arc (Glides from Midpoint 380, 250 + Loops Under Bottom with 40px Equal Gap + Glides to Midpoint 760, 250) */}
              <path
                className="vm-wave-path"
                d="M 380.0 250.0 L 399.5 307.6 A 180 180 0 0 0 740.5 307.6 L 760.0 250.0"
                stroke="#00a89d"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Node 3: Amber Arc (Glides from Midpoint 760, 250 + Loops Over Top with 40px Equal Gap to Terminal Dot) */}
              <path
                className="vm-wave-path"
                d="M 760.0 250.0 L 779.5 192.4 A 180 180 0 1 1 1097.4 353.2"
                stroke="#f5a623"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Node 3 Terminal Dot (Bottom-Right) */}
              <circle className="vm-wave-dot" cx="1097.4" cy="353.2" r="7" fill="#f5a623" />
              <circle className="vm-wave-dot" cx="1097.4" cy="353.2" r="3.5" fill="#ffffff" />
            </svg>

            {/* The 3 Circular Nodes (280px x 280px) precisely centered over X=190 (16.667%), 570 (50%), 950 (83.333%) */}
            <div className="absolute inset-0 pointer-events-none">
              {infographicNodes.map((item, idx) => {
                const xPercent = idx === 0
                  ? (190 / 1140) * 100
                  : idx === 1
                  ? 50
                  : (950 / 1140) * 100;

                return (
                  <div
                    key={item.title}
                    className="vm-node absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-auto"
                    style={{ left: `${xPercent.toFixed(3)}%` }}
                  >
                    <div
                      className="group relative w-[280px] h-[280px] xl:w-[18.6vw] xl:h-[18.6vw] rounded-full bg-white shadow-[0_16px_38px_rgba(0,0,0,0.07),0_4px_12px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col items-center justify-start pt-[78px] xl:pt-[5.1vw] px-6 xl:px-[1.4vw] pb-6 xl:pb-[1.4vw] text-center transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)] cursor-default"
                    >
                      <ShieldBadge color={item.color} icon={item.icon} />

                      <div className="flex flex-col items-center max-w-[225px] xl:max-w-[15vw] mx-auto">
                        <h4 className="vm-title font-display text-[21.5px] xl:text-[1.4vw] font-bold text-slate-900 leading-tight">
                          {item.title}
                        </h4>
                        <p
                          className="vm-subtitle mt-1 xl:mt-[0.25vw] text-[12.5px] xl:text-[0.82vw] font-bold uppercase tracking-wider"
                          style={{ color: item.color }}
                        >
                          {item.subtitle}
                        </p>
                        <p className="vm-desc mt-2 xl:mt-[0.5vw] text-[14px] xl:text-[0.92vw] leading-[1.48] text-slate-500 font-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* 2. TABLET & MOBILE VIEW: Responsive Serpentine Flow (Proper padding & auto-fitting on all mobile screens) */}
        <div className="xl:hidden py-4 sm:py-6">
          <div className="vm-wave-group relative w-full max-w-[390px] sm:max-w-[420px] mx-auto">
            
            {/* Vertical SVG: viewBox="0 0 420 1140", Centers at Y=190, 570, 950, X=210, Curve Radius 172 */}
            <svg
              viewBox="0 0 420 1140"
              className="w-full h-auto block select-none pointer-events-none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Concentric guide halo rings around cards */}
              <circle className="vm-halo" cx="210" cy="190" r="150" stroke="#f1f5f9" strokeWidth="1" />
              <circle className="vm-halo" cx="210" cy="570" r="150" stroke="#f1f5f9" strokeWidth="1" />
              <circle className="vm-halo" cx="210" cy="950" r="150" stroke="#f1f5f9" strokeWidth="1" />

              {/* Node 1: Coral Arc (Loops Over Top & Left with 42px Equal Gap) + Glides to Midpoint (210, 380) */}
              <path
                className="vm-wave-path"
                d="M 283.07 34.29 A 172 172 0 1 0 136.93 345.71 L 210.0 380.0"
                stroke="#ea5a37"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Node 1 Terminal Dot (Top-Right) */}
              <circle className="vm-wave-dot" cx="283.07" cy="34.29" r="7" fill="#ea5a37" />
              <circle className="vm-wave-dot" cx="283.07" cy="34.29" r="3.5" fill="#ffffff" />

              {/* Node 2: Teal Arc (Glides from Midpoint 210, 380 + Around Right with 42px Equal Gap + Glides to Midpoint 210, 760) */}
              <path
                className="vm-wave-path"
                d="M 210.0 380.0 L 283.07 414.29 A 172 172 0 0 1 283.07 725.71 L 210.0 760.0"
                stroke="#00a89d"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Node 3: Amber Arc (Glides from Midpoint 210, 760 + Around Left & Bottom with 42px Equal Gap to Terminal Dot) */}
              <path
                className="vm-wave-path"
                d="M 210.0 760.0 L 136.93 794.29 A 172 172 0 1 0 283.07 1105.71"
                stroke="#f5a623"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Node 3 Terminal Dot (Bottom-Right) */}
              <circle className="vm-wave-dot" cx="283.07" cy="1105.71" r="7" fill="#f5a623" />
              <circle className="vm-wave-dot" cx="283.07" cy="1105.71" r="3.5" fill="#ffffff" />
            </svg>

            {/* The 3 Circular Nodes pinned to exact vertical centers with responsive proportional sizing */}
            <div className="absolute inset-0 pointer-events-none">
              {infographicNodes.map((item, idx) => {
                const yPercent = idx === 0
                  ? (190 / 1140) * 100
                  : idx === 1
                  ? 50
                  : (950 / 1140) * 100;

                return (
                  <div
                    key={item.title}
                    className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-full flex justify-center"
                    style={{ top: `${yPercent.toFixed(3)}%` }}
                  >
                    <div
                      className="vm-node pointer-events-auto group relative w-[62%] aspect-square max-w-[260px] max-h-[260px] sm:max-w-[275px] sm:max-h-[275px] rounded-full bg-white shadow-[0_16px_38px_rgba(0,0,0,0.07),0_4px_12px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col items-center justify-start pt-[25%] pb-2 sm:pb-3 px-3 sm:px-4 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.12)] cursor-default"
                    >
                      <ShieldBadge color={item.color} icon={item.icon} />

                      {/* Content block: aligned consistently from the top below badge */}
                      <div className="flex flex-col items-center max-w-[86%] mx-auto px-1">
                        <h4 className="vm-title font-display text-[15px] sm:text-[18px] font-bold text-slate-900 leading-tight">
                          {item.title}
                        </h4>
                        <p
                          className="vm-subtitle mt-0.5 sm:mt-1 text-[10px] sm:text-[11.5px] font-bold uppercase tracking-wider"
                          style={{ color: item.color }}
                        >
                          {item.subtitle}
                        </p>
                        <p className="vm-desc mt-1 sm:mt-1.5 text-[10.5px] sm:text-[12.5px] leading-[1.38] sm:leading-[1.42] text-slate-500 font-normal">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
