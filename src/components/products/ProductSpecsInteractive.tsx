"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import type { Product } from "@/data/products";
import type { Variant } from "@/components/products/ProductDetailHero";

interface SpecRow {
  label: string;
  value: string;
}

interface ProductSpecsInteractiveProps {
  product: Product;
  specRows: SpecRow[];
  activeVariant: Variant;
  onSelectVariant: (variant: Variant) => void;
}

/**
 * Filters a spec value string containing `(P)` and `(T)` or `(S)` segments
 * to display only the active variant's values while preserving shared segments.
 */
function formatValueForVariant(value: string, variant: Variant): string {
  const hasPlain = value.includes("(P)");
  const hasTinOrSp = value.includes("(T)") || value.includes("(S)");
  if (!hasPlain || !hasTinOrSp) return value;

  const parts = value.split(/\s*\/\s*/);
  const filtered = parts.filter((part) => {
    if (variant === "plain") return !part.includes("(T)") && !part.includes("(S)");
    return !part.includes("(P)");
  });

  return filtered.length > 0 ? filtered.join(" / ") : value;
}

export function ProductSpecsInteractive({
  product,
  specRows,
  activeVariant,
  onSelectVariant,
}: ProductSpecsInteractiveProps) {
  const hasTin = Boolean(product.codes.tin);
  const contentRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  // GPU-accelerated entrance animation for content (summary, specs, CTAs) when variant changes
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!hasTin || !contentRef.current) return;

    const items = contentRef.current.querySelectorAll("p, dl > div, :scope > div:last-child");
    const xOffset = activeVariant === "tin" ? 18 : -18;

    gsap.fromTo(
      items,
      { opacity: 0, x: xOffset },
      {
        opacity: 1,
        x: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }, [activeVariant, hasTin]);

  const handleSelect = (variant: Variant) => {
    onSelectVariant(variant);
  };

  const activeCode =
    activeVariant === "tin" && product.codes.tin
      ? product.codes.tin
      : product.codes.plain;

  return (
    <div className="min-w-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between min-w-0">
        <h1 className="sheen-ink font-display text-[clamp(1.85rem,5.2vw,2.75rem)] lg:text-[2.6vw] font-semibold tracking-tight text-ink sm:text-4xl md:text-5xl lg:leading-[1.12] break-words">
          {product.name}
        </h1>

        {/* Interactive product code buttons */}
        <div
          className="flex flex-wrap shrink-0 items-center gap-2 lg:gap-[0.5vw] self-start sm:mt-1 lg:mt-[0.2vw]"
          role={hasTin ? "tablist" : undefined}
          aria-label={hasTin ? "Product variant codes" : undefined}
        >
          <button
            type="button"
            role={hasTin ? "tab" : undefined}
            aria-selected={hasTin ? activeVariant === "plain" : undefined}
            onClick={() => handleSelect("plain")}
            className={`group relative cursor-pointer rounded-xl lg:rounded-[0.7vw] border px-3.5 py-1.5 lg:px-[0.9vw] lg:py-[0.4vw] text-center sm:px-4 transition-all duration-300 ${
              activeVariant === "plain"
                ? "border-brand bg-brand text-white shadow-sm ring-2 ring-brand/20"
                : "border-brand/25 bg-white text-brand hover:border-brand/60 hover:bg-brand/5"
            }`}
          >
            <span
              className={`block text-[10px] lg:text-[0.65vw] font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeVariant === "plain" ? "text-white/85" : "text-brand/80"
              }`}
            >
              Plain Code
            </span>
            <span className="flex items-center justify-center font-mono text-[16px] sm:text-[18px] md:text-[20px] lg:text-[1.2vw] font-semibold tracking-tight">
              {product.codes.plain}
            </span>
          </button>

          {product.codes.tin && (
            <button
              type="button"
              role="tab"
              aria-selected={activeVariant === "tin"}
              onClick={() => handleSelect("tin")}
              className={`group relative cursor-pointer rounded-xl lg:rounded-[0.7vw] border px-3.5 py-1.5 lg:px-[0.9vw] lg:py-[0.4vw] text-center sm:px-4 transition-all duration-300 ${
                activeVariant === "tin"
                  ? "border-brand bg-brand text-white shadow-sm ring-2 ring-brand/20"
                  : "border-brand/25 bg-white text-brand hover:border-brand/60 hover:bg-brand/5"
              }`}
            >
              <span
                className={`block text-[10px] lg:text-[0.65vw] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  activeVariant === "tin" ? "text-white/85" : "text-brand/80"
                }`}
              >
                Tin/Sp. Code
              </span>
              <span className="flex items-center justify-center font-mono text-[16px] sm:text-[18px] md:text-[20px] lg:text-[1.2vw] font-semibold tracking-tight">
                {product.codes.tin}
              </span>
            </button>
          )}
        </div>
      </div>

      <div ref={contentRef}>
        <p className="mt-3.5 lg:mt-[0.9vw] max-w-xl lg:max-w-[36vw] text-[14.5px] lg:text-[1vw] leading-relaxed text-mid sm:text-[15.5px]">
          {product.summary}
        </p>

        {/* Specification table — dynamically updates based on active variant */}
        <dl className="mt-6 sm:mt-7 lg:mt-[1.4vw] border-t border-line">
        {specRows.map((row) => {
          const isVariantSpecific =
            hasTin &&
            row.value.includes("(P)") &&
            (row.value.includes("(T)") || row.value.includes("(S)"));
          const displayValue = hasTin
            ? formatValueForVariant(row.value, activeVariant)
            : row.value;

          return (
            <div
              key={row.label}
              className="flex flex-col gap-0.5 border-b border-line py-3 sm:py-3.5 lg:py-[0.75vw] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 lg:gap-[1.5vw]"
            >
              <dt className="text-[14px] lg:text-[0.92vw] font-medium text-mid sm:text-[15px]">
                {row.label}
              </dt>
              <dd
                data-variant-value={isVariantSpecific ? "true" : undefined}
                className="text-[14.5px] lg:text-[0.95vw] font-medium text-slate-800 sm:max-w-[65%] sm:text-right sm:text-[15.5px] break-words"
              >
                {displayValue}
              </dd>
            </div>
          );
        })}
      </dl>

      {/* CTAs */}
      <div className="mt-6 lg:mt-[1.4vw] flex flex-col gap-3 lg:gap-[0.8vw] sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          href={`/contact?product=${product.slug}&code=${activeCode}`}
          prefetch={true}
          className="group inline-flex h-11 lg:h-[2.8vw] items-center justify-center gap-2 lg:gap-[0.5vw] rounded-lg lg:rounded-[0.5vw] bg-brand px-5 lg:px-[1.4vw] text-sm lg:text-[0.92vw] font-medium text-white transition-colors hover:bg-brand-dark"
        >
          <span>Enquire about {activeCode}</span>
          <ArrowRight className="h-4 w-4 lg:h-[1vw] lg:w-[1vw] transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <Link
          href="/products"
          prefetch={true}
          className="inline-flex h-11 lg:h-[2.8vw] items-center justify-center gap-2 lg:gap-[0.5vw] rounded-lg lg:rounded-[0.5vw] border border-ink/20 px-5 lg:px-[1.4vw] text-sm lg:text-[0.92vw] font-medium text-ink transition-colors hover:border-ink hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4 lg:h-[1vw] lg:w-[1vw]" />
          <span>Back to products</span>
        </Link>
        </div>
      </div>
    </div>
  );
}

