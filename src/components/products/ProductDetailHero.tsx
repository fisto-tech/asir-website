"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ProductMedia } from "@/components/products/ProductMedia";
import { ProductSpecsInteractive } from "@/components/products/ProductSpecsInteractive";
import { lidImageFor, thirdImageFor, type Product } from "@/data/products";

export type Variant = "plain" | "tin";

interface SpecRow {
  label: string;
  value: string;
}

interface ProductDetailHeroProps {
  product: Product;
  specRows: SpecRow[];
  capacity: string;
  category: string;
}

export function ProductDetailHero({
  product,
  specRows,
  capacity,
  category,
}: ProductDetailHeroProps) {
  const hasTin = Boolean(product.codes.tin);
  const [activeVariant, setActiveVariant] = useState<Variant>("plain");
  const [timerKey, setTimerKey] = useState(0);
  const mediaRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  // Auto-animate between Plain and Tin/Sp. every 5 seconds when both exist
  useEffect(() => {
    if (!hasTin) return;

    const interval = setInterval(() => {
      setActiveVariant((prev) => (prev === "plain" ? "tin" : "plain"));
    }, 5000);

    return () => clearInterval(interval);
  }, [hasTin, timerKey]);

  // Animate product media on variant change (skip initial mount)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!hasTin || !mediaRef.current) return;

    const clipFrom =
      activeVariant === "tin"
        ? "inset(0% 0% 0% 100%)"
        : "inset(0% 100% 0% 0%)";

    gsap.fromTo(
      mediaRef.current,
      { clipPath: clipFrom, scale: 1.04, opacity: 0.7 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "expo.out",
        clearProps: "transform,clipPath",
      }
    );
  }, [activeVariant, hasTin]);

  const handleSelect = (variant: Variant) => {
    if (variant === activeVariant) return;
    setActiveVariant(variant);
    setTimerKey((k) => k + 1);
  };

  return (
    <div className="mt-5 lg:mt-[1.2vw] grid items-start lg:items-stretch gap-8 lg:gap-[2.5vw] pb-10 lg:pb-[2.5vw] lg:grid-cols-12">
      <div className="flex flex-col lg:col-span-5 lg:h-full">
        <div ref={mediaRef} className="flex flex-col lg:h-full">
          <ProductMedia
            src={product.image}
            alt={product.imageAlt}
            lidImage={lidImageFor(product)}
            stackedImage={thirdImageFor(product)}
            capacity={capacity}
            category={category}
            className="lg:h-full"
          />
        </div>
      </div>

      <div className="lg:col-span-7 min-w-0">
        <ProductSpecsInteractive
          product={product}
          specRows={specRows}
          activeVariant={activeVariant}
          onSelectVariant={handleSelect}
        />
      </div>
    </div>
  );
}

