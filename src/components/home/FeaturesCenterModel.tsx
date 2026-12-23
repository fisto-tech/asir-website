"use client";

import { useEffect, useState } from "react";

export function FeaturesCenterModel() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    import("@google/model-viewer")
      .then(() => {
        if (active) setReady(true);
      })
      .catch((err) => {
        console.error("Failed to load model-viewer:", err);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing pointer-events-auto outline-none focus:outline-none">
      <model-viewer
        src="/models/p20t.glb"
        alt="ASIR Containers 20L rigid pail 3D model"
        className="h-full w-full outline-none border-0 focus:outline-none focus-visible:outline-none"
        environment-image="legacy"
        shadow-intensity="0.85"
        shadow-softness="1"
        exposure="1.08"
        camera-orbit="28deg 76deg 140%"
        max-camera-orbit="auto auto 300%"
        field-of-view="34deg"
        auto-rotate
        auto-rotate-delay="0"
        rotation-per-second="18deg"
        interaction-prompt="none"
        interpolation-decay="120"
        camera-controls
        disable-zoom
        disable-pan
        loading="lazy"
        reveal="auto"
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "transparent",
          outline: "none",
          border: "none",
          boxShadow: "none",
        }}
      />
    </div>
  );
}

