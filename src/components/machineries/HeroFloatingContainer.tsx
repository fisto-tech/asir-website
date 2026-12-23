"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, reduceMotion } from "@/lib/animations";

export type HeroFloatingContainerProps = {
  className?: string;
};

type ModelViewerElement = HTMLElement & {
  cameraOrbit: string;
  model?: {
    materials?: Array<{ name?: string }>;
  };
  addEventListener: HTMLElement["addEventListener"];
  removeEventListener: HTMLElement["removeEventListener"];
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<ModelViewerElement> & {
          src?: string;
          alt?: string;
          "shadow-intensity"?: string;
          "shadow-softness"?: string;
          exposure?: string;
          "environment-image"?: string;
          "camera-orbit"?: string;
          "max-camera-orbit"?: string;
          "camera-target"?: string;
          "field-of-view"?: string;
          "auto-rotate"?: boolean | string;
          "auto-rotate-delay"?: string;
          "rotation-per-second"?: string;
          "interaction-prompt"?: string;
          "interpolation-decay"?: string;
          "disable-zoom"?: boolean | string;
          "disable-pan"?: boolean | string;
          loading?: "auto" | "lazy" | "eager";
          reveal?: "auto" | "interaction" | "manual";
          ar?: boolean;
        },
        ModelViewerElement
      >;
    }
  }
}

const BASE_AZIMUTH = 95; // degrees — angled so the front handle & grip are clearly visible
const BASE_POLAR = 74; // degrees
const HOVER_POLAR = 58; // degrees — tilts up slightly to show inside when lid opens
const CAMERA_RADIUS = "132%"; // bold, larger size with headroom for both lifted lid and shadow
const ROTATE_RANGE = 65; // degrees left/right on mouse move
const LID_LIFT_AMOUNT = 6.2; // clear open gap above the rim without clipping the top edge
const LID_TILT_X = -0.18; // radians — smooth backward tilt when lid opens

export function HeroFloatingContainer({
  className = "",
}: HeroFloatingContainerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const lidRef = useRef<{ position: { y: number }; rotation: { x: number } } | null>(null);
  const lidBaseYRef = useRef<number | null>(null);
  const lidBaseRotXRef = useRef<number | null>(null);
  const lidTweenRef = useRef<gsap.core.Tween | null>(null);
  const lidRotTweenRef = useRef<gsap.core.Tween | null>(null);
  const orbitStateRef = useRef({ azimuth: BASE_AZIMUTH, polar: BASE_POLAR });
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const [ready, setReady] = useState(false);

  // Dynamically load @google/model-viewer on the client only
  useEffect(() => {
    let mounted = true;
    import("@google/model-viewer")
      .then(() => {
        if (mounted) setReady(true);
      })
      .catch((err) => {
        console.error("Failed to load model-viewer:", err);
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Once the GLB loads, locate the LID.001 node inside model-viewer's internal Three.js scene
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !ready) return;

    const findLidNode = () => {
      // Find the private Three.js scene symbol exposed by model-viewer
      const symbols = Object.getOwnPropertySymbols(viewer);
      for (const sym of symbols) {
        if (sym.description === "scene" || sym.toString().includes("scene")) {
          const scene = (viewer as unknown as Record<symbol, unknown>)[sym] as
            | { traverse?: (cb: (obj: { name?: string; position?: { y: number } }) => void) => void }
            | undefined;
          if (scene && typeof scene.traverse === "function") {
            scene.traverse((obj) => {
              if (!lidRef.current && obj.name && /lid/i.test(obj.name) && obj.position) {
                lidRef.current = obj as { position: { y: number }; rotation: { x: number } };
                lidBaseYRef.current = obj.position.y;
                lidBaseRotXRef.current = (obj as { rotation?: { x: number } }).rotation?.x ?? 0;
              }
            });
            if (lidRef.current) return;
          }
        }
      }
    };

    const handleLoad = () => {
      findLidNode();
      // Retry briefly in case model hierarchy finishes attaching on next tick
      if (!lidRef.current) {
        setTimeout(findLidNode, 150);
      }
    };

    viewer.addEventListener("load", handleLoad);
    return () => {
      viewer.removeEventListener("load", handleLoad);
      lidTweenRef.current?.kill();
      lidRotTweenRef.current?.kill();
      orbitTweenRef.current?.kill();
    };
  }, [ready]);

  const animateLid = (open: boolean) => {
    const lid = lidRef.current;
    const baseY = lidBaseYRef.current;
    const baseRotX = lidBaseRotXRef.current ?? 0;
    if (!lid || baseY === null || reduceMotion()) return;

    lidTweenRef.current?.kill();
    lidTweenRef.current = gsap.to(lid.position, {
      y: open ? baseY + LID_LIFT_AMOUNT : baseY,
      duration: open ? 0.9 : 0.72,
      ease: open ? "expo.out" : "power3.inOut",
    });

    if (lid.rotation) {
      lidRotTweenRef.current?.kill();
      lidRotTweenRef.current = gsap.to(lid.rotation, {
        x: open ? baseRotX + LID_TILT_X : baseRotX,
        duration: open ? 0.95 : 0.72,
        ease: open ? "expo.out" : "power3.inOut",
      });
    }
  };

  const applyOrbit = (azimuth: number, polar: number) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.setAttribute("camera-orbit", `${azimuth.toFixed(2)}deg ${polar.toFixed(2)}deg ${CAMERA_RADIUS}`);
  };

  const handleMouseEnter = () => {
    animateLid(true);
    if (reduceMotion()) return;
    orbitTweenRef.current?.kill();
    orbitTweenRef.current = gsap.to(orbitStateRef.current, {
      polar: HOVER_POLAR,
      duration: 0.6,
      ease: "power3.out",
      onUpdate: () => applyOrbit(orbitStateRef.current.azimuth, orbitStateRef.current.polar),
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const targetAzimuth = BASE_AZIMUTH + normX * ROTATE_RANGE * 2;

    orbitTweenRef.current?.kill();
    orbitTweenRef.current = gsap.to(orbitStateRef.current, {
      azimuth: targetAzimuth,
      polar: HOVER_POLAR,
      duration: 0.35,
      ease: "power2.out",
      onUpdate: () => applyOrbit(orbitStateRef.current.azimuth, orbitStateRef.current.polar),
    });
  };

  const handleMouseLeave = () => {
    animateLid(false);
    orbitTweenRef.current?.kill();
    orbitTweenRef.current = gsap.to(orbitStateRef.current, {
      azimuth: BASE_AZIMUTH,
      polar: BASE_POLAR,
      duration: 0.65,
      ease: "power3.out",
      onUpdate: () => applyOrbit(orbitStateRef.current.azimuth, orbitStateRef.current.polar),
    });
  };

  return (
    <div
      ref={rootRef}
      className={`relative flex flex-col items-center justify-center select-none pb-2 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-[240px] h-[290px] sm:w-[290px] sm:h-[350px] md:w-[330px] md:h-[395px] lg:w-[390px] lg:h-[465px] xl:w-[430px] xl:h-[510px] cursor-grab active:cursor-grabbing">
        {ready && (
          <model-viewer
            ref={viewerRef}
            src="/models/p20t.glb"
            alt="ASIR Containers 20L rigid pail 3D model"
            shadow-intensity="0.85"
            shadow-softness="1"
            exposure="1.08"
            camera-orbit={`${BASE_AZIMUTH}deg ${BASE_POLAR}deg ${CAMERA_RADIUS}`}
            max-camera-orbit="auto auto 300%"
            field-of-view="34deg"
            auto-rotate
            auto-rotate-delay="0"
            rotation-per-second="16deg"
            interaction-prompt="none"
            interpolation-decay="120"
            disable-zoom
            disable-pan
            loading="eager"
            reveal="auto"
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "transparent",
              outline: "none",
            }}
          />
        )}
      </div>
    </div>
  );
}
