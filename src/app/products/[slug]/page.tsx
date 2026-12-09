import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { ProductDetailHero } from "@/components/products/ProductDetailHero";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductApplicationsShowcase } from "@/components/products/ProductApplicationsShowcase";
import { ProductQualityInspection } from "@/components/products/ProductQualityInspection";
import { ColorCTA } from "@/components/sections/ColorCTA";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedIcon, applicationIcons, type IconMotion } from "@/components/ui/AnimatedIcon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  applicationsFor,
  capacityDisplay,
  codesFor,
  colorsFor,
  getProduct,
  getRelatedProducts,
  lidsFor,
  products,
} from "@/data/products";
import { site } from "@/data/site";
import { swatches } from "@/lib/colors";

type PageProps = { params: Promise<{ slug: string }> };

const motionByApplication: Record<string, IconMotion> = {
  paint: "swing",
  agro: "float",
  food: "pulse",
  lube: "float",
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) return { title: "Container not found" };

  const codes = codesFor(product).join(" / ");
  const title = `${product.name} — ${capacityDisplay(product)} (${codes})`;
  const description = `${product.summary} Product codes: ${codes}. Available colours: ${colorsFor(product).join(", ")}.`;

  return {
    title,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: `${site.url}/products/${product.slug}`,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const productApplications = applicationsFor(product);
  const applicationNames = productApplications.map((application) => application.name);
  const colors = colorsFor(product);
  const lids = lidsFor(product);
  const related = getRelatedProducts(product, 3);

  // Extract GSL and OFC specifications
  const gslMatch = product.specs.gslOfc.match(/GSL\s*([^/]+)/i)?.[1]?.trim();
  const ofcMatch = product.specs.gslOfc.match(/OFC\s*(.+)/i)?.[1]?.trim();

  const brimfulValue = product.specs.brimful
    ? (gslMatch ? `${product.specs.brimful} (${gslMatch})` : product.specs.brimful)
    : (gslMatch || "—");

  const ofcValue = ofcMatch || product.specs.gslOfc || "—";

  const lidStr = lids.length > 0 ? lids.join(", ") : "";
  const lockStr = product.locks.length > 0 ? product.locks.join(", ") : "";
  const lidAndLockValue = [lidStr, lockStr].filter(Boolean).join(" / ") || "Not applicable";

  const specRows: { label: string; value: string }[] = [
    { label: "Capacity", value: capacityDisplay(product) },
    { label: "Material", value: product.material || "Polypropylene (PP)" },
    { label: "Brimful capacity (GSL)", value: brimfulValue },
    { label: "OFC (Optimum Filling Capacity)", value: ofcValue },
    { label: "Height", value: product.specs.height },
    { label: "Weight", value: product.specs.weight ?? "Available on enquiry" },
    { label: "Lid Options / Lock Type", value: lidAndLockValue },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    image: `${site.url}${product.image}`,
    sku: product.codes.plain,
    mpn: product.codes.plain,
    category: applicationNames.join(", "),
    brand: { "@type": "Brand", name: site.name },
    manufacturer: { "@type": "Organization", name: site.name, url: site.url },
    url: `${site.url}/products/${product.slug}`,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Capacity", value: capacityDisplay(product) },
      { "@type": "PropertyValue", name: "Material", value: product.material || "Polypropylene (PP)" },
      { "@type": "PropertyValue", name: "Brimful capacity (GSL)", value: brimfulValue },
      { "@type": "PropertyValue", name: "OFC (Optimum Filling Capacity)", value: ofcValue },
      { "@type": "PropertyValue", name: "Height", value: product.specs.height },
      { "@type": "PropertyValue", name: "Weight", value: product.specs.weight ?? "Available on enquiry" },
      { "@type": "PropertyValue", name: "Lid Options / Lock Type", value: lidAndLockValue },
      { "@type": "PropertyValue", name: "Product codes", value: codesFor(product).join(", ") },
      ...(product.codes.tin
        ? [{ "@type": "PropertyValue", name: "Tinned code", value: product.codes.tin }]
        : []),
    ],
    // Prices, GTINs, dimensions and material grades are intentionally omitted
    // until ASIR Containers supplies verified commercial data.
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${site.url}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <div className="border-b border-line bg-white pt-20 lg:pt-[5.5vw]">
        <div className="shell max-w-[1440px] lg:max-w-[92vw] px-5 sm:px-8 lg:px-[4vw]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 lg:gap-[0.5vw] text-[14px] lg:text-[0.9vw] font-medium text-mid sm:text-[14.5px]"
          >
            <Link href="/" prefetch={true} className="transition-colors hover:text-ink">
              Home
            </Link>
            <span aria-hidden className="text-mid/40">
              /
            </span>
            <Link href="/products" prefetch={true} className="transition-colors hover:text-ink">
              Products
            </Link>
            <span aria-hidden className="text-mid/40">
              /
            </span>
            <span className="font-semibold text-ink">{product.codes.plain}</span>
          </nav>

          <ProductDetailHero
            product={product}
            specRows={specRows}
            capacity={capacityDisplay(product)}
            category={applicationNames.join(" · ")}
          />
        </div>
      </div>

      {/* Applications (auto-updating & interactive hover image showcase) */}
      <Reveal>
        <ProductApplicationsShowcase
          applications={productApplications}
          productName={product.name}
        />
      </Reveal>

      {/* Quality and Inspection */}
      <ProductQualityInspection />

      {/* Related */}
      <section className="bg-white pt-3 sm:pt-4 lg:pt-[1vw] pb-3 sm:pb-4 lg:pb-[1.5vw]">
        <div className="shell max-w-[1440px] lg:max-w-[92vw] px-5 sm:px-8 lg:px-[4vw]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6 lg:pb-[1.2vw]">
            <div>
              <SectionLabel index={undefined}>Related containers</SectionLabel>
              <h2 className="text-2xl sm:text-3xl lg:text-[2vw] font-bold tracking-tight mt-4 lg:mt-[0.8vw] text-ink">Same applications, other pack sizes.</h2>
            </div>
            <Link
              href="/products"
              prefetch={true}
              className="group inline-flex items-center gap-2 lg:gap-[0.5vw] text-sm lg:text-[0.92vw] font-medium text-ink transition-colors hover:text-brand"
            >
              View all containers
              <ArrowUpRight className="h-4 w-4 lg:h-[1vw] lg:w-[1vw] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="mt-8 lg:mt-[1.8vw] grid gap-6 lg:gap-[1.5vw] sm:grid-cols-2 lg:grid-cols-3 max-w-[1020px] lg:max-w-[70vw] items-stretch">
            {related.map((item, relatedIndex) => (
              <li key={item.slug} className="h-full flex flex-col">
                <ProductCard product={item} index={relatedIndex} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Enquiry banner — unified ColorCTA matching all site banners */}
      <ColorCTA
        eyebrow="Next Step"
        heading="Need this container in a specific colour or closure?"
        body={
          <>
            <span className="sm:block">
              Send us the code ({codesFor(product).join(" or ")}), required colours and batch volume. We will confirm lead times and{" "}
            </span>
            <span className="sm:block">
              mould allocation directly.
            </span>
          </>
        }
        ctaLabel="Start an enquiry"
        ctaHref={`/contact?product=${product.slug}`}
        image="/images/facility/dispatch.jpg"
        imageAlt="Dispatch bay and warehouse storage racks"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </>
  );
}
