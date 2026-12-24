/**
 * ASIR CONTAINERS — centralised product dataset.
 *
 * SOURCE OF TRUTH
 * ---------------
 * This dataset is transcribed directly from the client's final product table
 * (S.No 1–17). Each row is one container record. Nothing here is inferred
 * except the items listed in CONTENT-NOTES.md.
 *
 * KEY RULES ENCODED BELOW
 * -----------------------
 * • `applications` comes straight from the table's Paint / Agro / Food / Lube
 *   columns — an application is only listed where the table marks "Y".
 * • `codes.plain` is the "Plain" product code; `codes.tin` is the "Tin/Sp."
 *   code. A container with no Tin/Sp. code has no tinned variant.
 * • Lid options are DERIVED, not assumed: Plain → "Flat Lid",
 *   Tin/Sp. → "Tind Lid" (the supplied spelling is preserved).
 * • Litres, millilitres and kilograms stay in their own unit. 1 KG is never
 *   treated as 1 L.
 * • Two 1 Litre records (P1a, P1b) and two 20 Litre records (P20a, P20b) are
 *   kept separate because they carry different product codes.
 *
 * To add a container: copy a record, give it a unique slug + codes, and the
 * range, filters, application pages, counters, sitemap and static build
 * pick it up automatically.
 */

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

export type ApplicationSlug = "paint" | "agro" | "food" | "lube";

export type ColorName = "White" | "Green" | "Red" | "Black";

export type LidType = "Plain lid" | "Spout lid" | "Pail containers with tinting cap";

export type LockType = "Outer Lock" | "Inner Lock";

export type ProductTypeSlug = "paint-pail" | "storage-pail" | "round-pail" | "square-pail";

export type CapacityUnit = "ml" | "L" | "kg";

export interface Product {
  /** URL segment — /products/[slug] */
  slug: string;
  /** Display name, built from the table's product column. */
  name: string;
  /** Format family (see productTypes). */
  type: ProductTypeSlug;
  capacity: { value: number; unit: CapacityUnit };
  /**
   * Physical record for the container. Placeholder figures supplied for this
   * build — replace with the client's measured drawing values per code.
   */
  specs: { height: string; bottom: string; gslOfc: string; weight?: string };
  /** Applications marked "Y" in the table. */
  applications: ApplicationSlug[];
  /** Product codes exactly as supplied. */
  codes: { plain: string; tin?: string };
  locks: LockType[];
  lids: LidType[];
  material: string;
  /** Optional per-container colour confirmation; overrides the category rule. */
  colorsOverride?: ColorName[];
  image: string;
  imageAlt: string;
  /** Optional custom 3rd detail shot (stacked pails) for the product page. */
  stackedImage?: string;
  summary: string;
  context: string;
  featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/* Reference data                                                              */
/* -------------------------------------------------------------------------- */

export type Application = {
  slug: ApplicationSlug;
  name: string;
  index: string;
  blurb: string;
  longBlurb: string;
  image: string;
  imageAlt: string;
  /** Optional custom 3rd detail shot (stacked pails) for the product page. */
  stackedImage?: string;
};

export const applications: Application[] = [
  {
    slug: "paint",
    name: "Paint",
    index: "01",
    blurb:
      "The widest run in the range — 500 ml retail pails through 20 litre and 20 KG bulk containers.",
    longBlurb:
      "Almost the whole tool room: every P-series paint pail from 500 ml to 20 litre, plus the K-series pails from 1 KG to 20 KG.",
    image: "/images/applications/paint.webp",
    imageAlt: "Interior painting job site with paint pails, ladders, and roller trays",
  },
  {
    slug: "agro",
    name: "Agro",
    index: "02",
    blurb:
      "Paint-pail tooling and the 5 litre round container supplied for agro-chemical packing.",
    longBlurb:
      "The same P-series containers as paint — 500 ml through 20 litre, 10 KG — plus the 5 litre round A5.",
    image: "/images/applications/agro.webp",
    imageAlt: "Agricultural field crop environment with heavy duty green agro-chemical pails",
  },
  {
    slug: "food",
    name: "Food",
    index: "03",
    blurb:
      "From 500 ml pails to the 15 and 17 litre interlock square containers for food packing.",
    longBlurb:
      "The widest spread: small P-series pails, K-series weight-marked containers, and 5, 15 and 17 litre F-series square pails.",
    image: "/images/applications/food.webp",
    imageAlt: "Food manufacturing facility with food grade plastic pails and processing line",
  },
  {
    slug: "lube",
    name: "Lube",
    index: "04",
    blurb:
      "Weight-marked pails for oil and grease — 2 KG and 5 KG, 20 KG, and the 5 litre round A5.",
    longBlurb:
      "The K-series weight-marked containers — 2 KG, 5 KG, 20 KG — and the 5 litre round A5.",
    image: "/images/applications/lube.webp",
    imageAlt: "Red plastic industrial pail container for lubricants with white lid",
  },
];

export const colorOptions: ColorName[] = ["White", "Green", "Red", "Black"];

/** Colour availability rule, per the supplied brief. */
const COLORS_BY_APPLICATION: Record<ApplicationSlug, ColorName[]> = {
  paint: ["White", "Green", "Red"],
  lube: ["White", "Green", "Red"],
  agro: ["Green"],
  food: ["White", "Black"],
};

export const lidOptions: LidType[] = ["Plain lid", "Spout lid", "Pail containers with tinting cap"];
export const lockOptions: LockType[] = ["Outer Lock", "Inner Lock"];

export const productTypes: { slug: ProductTypeSlug; name: string; note: string }[] = [
  { slug: "paint-pail", name: "Paint Pail", note: "P-series round pails, 500 ml – 20 L" },
  { slug: "storage-pail", name: "Storage Pail", note: "K-series weight-marked pails, 1 – 20 KG" },
  { slug: "round-pail", name: "Round Pail", note: "A-series round container" },
  { slug: "square-pail", name: "Square Pail", note: "F-series square pails with locking lids" },
];

/* -------------------------------------------------------------------------- */
/* Products — S.No 1–17 from the final product table                           */
/* -------------------------------------------------------------------------- */

export const products: Product[] = [
  {
    slug: "500-ml-p2",
    name: "500 ML",
    type: "paint-pail",
    capacity: { value: 500, unit: "ml" },
    specs: { height: "85 ± 2 mm", bottom: "112 ± 2 mm", gslOfc: "0.676 ltr", weight: "54 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P/2" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p_2.webp",
    imageAlt: "ASIR 500 ML paint pail container (AC/P/2)",
    stackedImage: "/images/detail/stacked-pails-p2.webp",
    summary:
      "Compact 500 ml round pail supplied plain (AC/P/2) for paint packing. Brimful volume: 0.764 ltr.",
    context:
      "Quoted separately by its exact code AC/P/2.",
    featured: true,
  },
  {
    slug: "1-ltr-p1a",
    name: "1 LTR",
    type: "paint-pail",
    capacity: { value: 1, unit: "L" },
    specs: { height: "140 ± 2 mm", bottom: "110 ± 2 mm", gslOfc: "1.177 ltr", weight: "80 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P1A" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p1a.webp",
    imageAlt: "ASIR 1 LTR paint pail container (AC/P1a)",
    summary:
      "Retail-scale 1 litre round pail supplied plain (AC/P1a) for paint packing. Brimful volume: 1.261 ltr.",
    context:
      "Quoted separately by its exact code AC/P1a.",
  },
  {
    slug: "1-ltr-p1b",
    name: "1 LTR",
    type: "paint-pail",
    capacity: { value: 1, unit: "L" },
    specs: { height: "135 ± 2 mm", bottom: "108 ± 2 mm", gslOfc: "1.101 ltr", weight: "74 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P1B" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p1b.webp",
    imageAlt: "ASIR 1 LTR paint pail container (AC/P1b)",
    summary:
      "1 litre round pail supplied plain (AC/P1b) for paint packing. Brimful volume: 1.168 ltr.",
    context:
      "Quoted separately by its exact code AC/P1b.",
  },
  {
    slug: "1-ltr-p1c",
    name: "1 LTR",
    type: "paint-pail",
    capacity: { value: 1, unit: "L" },
    specs: { height: "145 ± 2 mm", bottom: "105 ± 2 mm", gslOfc: "1.270 ltr", weight: "80 gm" },
    applications: ["lube"],
    codes: { plain: "AC/P1C" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p1c.webp",
    imageAlt: "ASIR 1 LTR lube pail container (AC/P1c)",
    summary:
      "1 litre round pail supplied plain (AC/P1c) for lubricant packing. Brimful volume: 1.294 ltr.",
    context:
      "Quoted separately by its exact code AC/P1c for lube packing.",
  },
  {
    slug: "4-ltr-p4",
    name: "4 LTR",
    type: "paint-pail",
    capacity: { value: 4, unit: "L" },
    specs: { height: "210 ± 2 mm", bottom: "175 ± 4 mm", gslOfc: "4.474 ltr", weight: "231 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P4" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p4.webp",
    imageAlt: "ASIR 4 LTR paint pail container (AC/P4)",
    summary:
      "Mid-retail 4 litre round pail supplied plain (AC/P4) for paint packing. Brimful volume: 4.755 ltr.",
    context:
      "Quoted separately by its exact code AC/P4.",
  },
  {
    slug: "5-ltr-a5",
    name: "5 LTR",
    type: "round-pail",
    capacity: { value: 5, unit: "L" },
    specs: { height: "215 ± 2 mm", bottom: "177 ± 4 mm", gslOfc: "5.552 ltr", weight: "260 gm" },
    applications: ["agro", "lube"],
    codes: { plain: "AC/A5" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/a5.webp",
    imageAlt: "ASIR 5 LTR round pail container (AC/A5)",
    summary:
      "5 litre round pail supplied plain (AC/A5) for agro and lube packing. Brimful volume: 5.673 ltr.",
    context:
      "Quoted separately by its exact code AC/A5.",
    featured: true,
  },
  {
    slug: "5-ltr-i-p-f5p",
    name: "5 LTR (I) (p)",
    type: "square-pail",
    capacity: { value: 5, unit: "L" },
    specs: { height: "215 ± 2 mm", bottom: "177 ± 4 mm", gslOfc: "5.692 ltr", weight: "237 gm" },
    applications: ["food"],
    codes: { plain: "AC/F5P" },
    locks: ["Inner Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f5ip.webp",
    imageAlt: "ASIR 5 LTR (I) (p) square interlock pail container (AC/F5p)",
    summary:
      "5 litre square interlock pail supplied plain (AC/F5p) for food and dairy packing. Brimful volume: 6.056 ltr.",
    context:
      "Quoted separately by its exact code AC/F5p.",
  },
  {
    slug: "5-ltr-i-s-f5s",
    name: "5 LTR (I) (s)",
    type: "square-pail",
    capacity: { value: 5, unit: "L" },
    specs: { height: "215 ± 2 mm", bottom: "177 ± 4 mm", gslOfc: "5.486 ltr", weight: "237 gm" },
    applications: ["food"],
    codes: { plain: "AC/F5S" },
    locks: ["Inner Lock"],
    lids: ["Spout lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f5is.webp",
    imageAlt: "ASIR 5 LTR (I) (s) square interlock spout pail container (AC/F5s)",
    summary:
      "5 litre square interlock pail with spout lid (AC/F5s) for food and dairy packing. Brimful volume: 6.056 ltr.",
    context:
      "Quoted separately by its exact code AC/F5s.",
  },
  {
    slug: "10-ltr-p-p10p",
    name: "10 LTR (P)",
    type: "paint-pail",
    capacity: { value: 10, unit: "L" },
    specs: { height: "290 ± 2 mm", bottom: "217 ± 4 mm", gslOfc: "12.004 ltr", weight: "521 gm" },
    applications: ["paint", "agro"],
    codes: { plain: "AC/P10P" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p10p.webp",
    imageAlt: "ASIR 10 LTR (P) paint pail container (AC/P10p)",
    summary:
      "10 litre round pail supplied plain (AC/P10p) for paint and agro packing. Brimful volume: 12.072 ltr.",
    context:
      "Quoted separately by its exact code AC/P10p for paint and agro-chemical packing.",
    featured: true,
  },
  {
    slug: "10-ltr-t-p10t",
    name: "10 LTR (T)",
    type: "paint-pail",
    capacity: { value: 10, unit: "L" },
    specs: { height: "290 ± 2 mm", bottom: "217 ± 4 mm", gslOfc: "11.378 ltr", weight: "528 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P10T" },
    locks: ["Outer Lock"],
    lids: ["Pail containers with tinting cap"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p10t.webp",
    imageAlt: "ASIR 10 LTR (T) paint pail container (AC/P10t)",
    summary:
      "10 litre round paint pail with tinting cap (AC/P10t). Brimful volume: 12.072 ltr.",
    context:
      "Quoted separately by its exact code AC/P10t for paint packing.",
    featured: true,
  },
  {
    slug: "15-ltr-f15p",
    name: "15 LTR",
    type: "square-pail",
    capacity: { value: 15, unit: "L" },
    specs: { height: "320 ± 2 mm", bottom: "250 ± 4 mm", gslOfc: "16.547 ltr", weight: "705 gm" },
    applications: ["lube"],
    codes: { plain: "AC/F15P" },
    locks: ["Inner Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f15p.webp",
    imageAlt: "ASIR 15 LTR square pail container (AC/F15p)",
    summary:
      "15 litre square pail supplied plain (AC/F15p) for lube packing. Brimful volume: 17.084 ltr.",
    context:
      "Quoted separately by its exact code AC/F15p.",
  },
  {
    slug: "15-ltr-f15s",
    name: "15 LTR",
    type: "square-pail",
    capacity: { value: 15, unit: "L" },
    specs: { height: "320 ± 2 mm", bottom: "250 ± 4 mm", gslOfc: "16.356 ltr", weight: "705 gm" },
    applications: ["lube"],
    codes: { plain: "AC/F15S" },
    locks: ["Inner Lock"],
    lids: ["Spout lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f15s.webp",
    imageAlt: "ASIR 15 LTR square spout pail container (AC/F15s)",
    summary:
      "15 litre square pail with spout lid (AC/F15s) for lube packing. Brimful volume: 17.084 ltr.",
    context:
      "Quoted separately by its exact code AC/F15s.",
  },
  {
    slug: "17-ltr-i-p-f17ip",
    name: "17 LTR (I) (p)",
    type: "square-pail",
    capacity: { value: 17, unit: "L" },
    specs: { height: "340 ± 2 mm", bottom: "235 ± 4 mm", gslOfc: "18.2 ltr", weight: "682 gm" },
    applications: ["food"],
    codes: { plain: "AC/F17IP" },
    locks: ["Inner Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f17ip.webp",
    imageAlt: "ASIR 17 LTR (I) (p) square interlock pail container (AC/F17ip)",
    summary:
      "17 litre square interlock pail supplied plain (AC/F17ip) for food and dairy packing. Brimful volume: 18.782 ltr.",
    context:
      "Quoted separately by its exact code AC/F17ip.",
    featured: true,
  },
  {
    slug: "17-ltr-i-s-f17is",
    name: "17 LTR (I) (s)",
    type: "square-pail",
    capacity: { value: 17, unit: "L" },
    specs: { height: "340 ± 2 mm", bottom: "235 ± 4 mm", gslOfc: "18.077 ltr", weight: "682 gm" },
    applications: ["food"],
    codes: { plain: "AC/F17IS" },
    locks: ["Inner Lock"],
    lids: ["Spout lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f17is.webp",
    imageAlt: "ASIR 17 LTR (I) (s) square interlock spout pail container (AC/F17is)",
    summary:
      "17 litre square interlock pail with spout lid (AC/F17is) for food and dairy packing. Brimful volume: 18.782 ltr.",
    context:
      "Quoted separately by its exact code AC/F17is.",
  },
  {
    slug: "17-ltr-o-p-f17op",
    name: "17 LTR (O) (p)",
    type: "square-pail",
    capacity: { value: 17, unit: "L" },
    specs: { height: "340 ± 2 mm", bottom: "235 ± 4 mm", gslOfc: "18.084 ltr", weight: "652 gm" },
    applications: ["food"],
    codes: { plain: "AC/F17OP" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/f17op.webp",
    imageAlt: "ASIR 17 LTR (O) (p) square outer lock pail container (AC/F17op)",
    summary:
      "17 litre square outer lock pail supplied plain (AC/F17op) for food and dairy packing. Brimful volume: 18.678 ltr.",
    context:
      "Quoted separately by its exact code AC/F17op.",
  },
  {
    slug: "20-ltr-p-p20ap",
    name: "20 LTR (P)",
    type: "paint-pail",
    capacity: { value: 20, unit: "L" },
    specs: { height: "385 ± 2 mm", bottom: "265 ± 4 mm", gslOfc: "21.782 ltr", weight: "1008 gm" },
    applications: ["paint", "agro"],
    codes: { plain: "AC/P20AP" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p20ap.webp",
    imageAlt: "ASIR 20 LTR (P) paint pail container (AC/P20ap)",
    summary:
      "Bulk 20 litre round pail supplied plain (AC/P20ap) for paint and agro packing. Brimful volume: 22.32 ltr.",
    context:
      "Quoted separately by its exact code AC/P20ap for paint and agro-chemical packing.",
    featured: true,
  },
  {
    slug: "20-ltr-t-p20at",
    name: "20 LTR (T)",
    type: "paint-pail",
    capacity: { value: 20, unit: "L" },
    specs: { height: "385 ± 2 mm", bottom: "265 ± 4 mm", gslOfc: "21.544 ltr", weight: "1016 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P20AT" },
    locks: ["Outer Lock"],
    lids: ["Pail containers with tinting cap"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p20at.webp",
    imageAlt: "ASIR 20 LTR (T) paint pail container (AC/P20at)",
    summary:
      "Bulk 20 litre round paint pail with tinting cap (AC/P20at). Brimful volume: 22.32 ltr.",
    context:
      "Quoted separately by its exact code AC/P20at for paint packing.",
    featured: true,
  },
  {
    slug: "20-ltr-p-p20bp",
    name: "20 LTR (P)",
    type: "paint-pail",
    capacity: { value: 20, unit: "L" },
    specs: { height: "385 ± 2 mm", bottom: "265 ± 4 mm", gslOfc: "21.574 ltr", weight: "966 gm" },
    applications: ["paint", "agro"],
    codes: { plain: "AC/P20BP" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p20bp.webp",
    imageAlt: "ASIR 20 LTR (P) paint pail container (AC/P20bp)",
    summary:
      "20 litre round pail supplied plain (AC/P20bp) for paint and agro packing. Brimful volume: 22.364 ltr.",
    context:
      "Quoted separately by its exact code AC/P20bp for paint and agro-chemical packing.",
  },
  {
    slug: "20-ltr-t-p20bt",
    name: "20 LTR (T)",
    type: "paint-pail",
    capacity: { value: 20, unit: "L" },
    specs: { height: "385 ± 2 mm", bottom: "265 ± 4 mm", gslOfc: "21.458 ltr", weight: "982 gm" },
    applications: ["paint"],
    codes: { plain: "AC/P20BT" },
    locks: ["Outer Lock"],
    lids: ["Pail containers with tinting cap"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/p20bt.webp",
    imageAlt: "ASIR 20 LTR (T) paint pail container (AC/P20bt)",
    summary:
      "20 litre round paint pail with tinting cap (AC/P20bt). Brimful volume: 22.364 ltr.",
    context:
      "Quoted separately by its exact code AC/P20bt for paint packing.",
  },
  {
    slug: "1-kg-k1",
    name: "1 KG",
    type: "storage-pail",
    capacity: { value: 1, unit: "kg" },
    specs: { height: "110 ± 2 mm", bottom: "91 ± 2 mm", gslOfc: "0.742 ltr", weight: "47 gm" },
    applications: ["paint"],
    codes: { plain: "AC/K1" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k1.webp",
    imageAlt: "ASIR 1 KG storage pail container (AC/K1)",
    summary:
      "1 KG weight-marked pail supplied plain (AC/K1) for paint packing. Brimful volume: 0.751 ltr.",
    context:
      "Quoted separately by its exact code AC/K1.",
  },
  {
    slug: "2-kg-k2",
    name: "2 KG",
    type: "storage-pail",
    capacity: { value: 2, unit: "kg" },
    specs: { height: "140 ± 2 mm", bottom: "118 ± 2 mm", gslOfc: "1.552 ltr", weight: "92 gm" },
    applications: ["agro", "lube"],
    codes: { plain: "AC/K2" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k2.webp",
    imageAlt: "ASIR 2 KG storage pail container (AC/K2)",
    summary:
      "2 KG weight-marked pail supplied plain (AC/K2) for agro and lube packing. Brimful volume: 1.582 ltr.",
    context:
      "Quoted separately by its exact code AC/K2.",
    featured: true,
  },
  {
    slug: "5-kg-k5",
    name: "5 KG",
    type: "storage-pail",
    capacity: { value: 5, unit: "kg" },
    specs: { height: "185 ± 2 mm", bottom: "157 ± 4 mm", gslOfc: "3.814 ltr", weight: "181 gm" },
    applications: ["agro", "lube"],
    codes: { plain: "AC/K5" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k5.webp",
    imageAlt: "ASIR 5 KG storage pail container (AC/K5)",
    summary:
      "5 KG weight-marked pail supplied plain (AC/K5) for agro and lube packing. Brimful volume: 3.935 ltr.",
    context:
      "Quoted separately by its exact code AC/K5.",
  },
  {
    slug: "10-kg-p-k10p",
    name: "10 KG (P)",
    type: "storage-pail",
    capacity: { value: 10, unit: "kg" },
    specs: { height: "255 ± 2 mm", bottom: "193 ± 4 mm", gslOfc: "7.759 ltr", weight: "419 gm" },
    applications: ["agro"],
    codes: { plain: "AC/K10P" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k10p.webp",
    imageAlt: "ASIR 10 KG (P) storage pail container (AC/K10p)",
    summary:
      "10 KG weight-marked pail supplied plain (AC/K10p) for agro packing. Brimful volume: 8.166 ltr.",
    context:
      "Quoted separately by its exact code AC/K10p.",
  },
  {
    slug: "10-kg-t-k10t",
    name: "10 KG (T)",
    type: "storage-pail",
    capacity: { value: 10, unit: "kg" },
    specs: { height: "255 ± 2 mm", bottom: "193 ± 4 mm", gslOfc: "7.685 ltr", weight: "431 gm" },
    applications: ["paint"],
    codes: { plain: "AC/K10T" },
    locks: ["Outer Lock"],
    lids: ["Pail containers with tinting cap"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k10t.webp",
    imageAlt: "ASIR 10 KG (T) storage pail container (AC/K10t)",
    summary:
      "10 KG weight-marked pail with tinting cap (AC/K10t). Brimful volume: 8.166 ltr.",
    context:
      "Quoted separately by its exact code AC/K10t.",
  },
  {
    slug: "20-kg-p-k20p",
    name: "20 KG (P)",
    type: "storage-pail",
    capacity: { value: 20, unit: "kg" },
    specs: { height: "285 ± 2 mm", bottom: "258 ± 4 mm", gslOfc: "15.242 ltr", weight: "704 gm" },
    applications: ["paint"],
    codes: { plain: "AC/K20P" },
    locks: ["Outer Lock"],
    lids: ["Plain lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k20p.webp",
    imageAlt: "ASIR 20 KG (P) storage pail container (AC/K20p)",
    summary:
      "Bulk 20 KG weight-marked pail supplied plain (AC/K20p). Brimful volume: 15.572 ltr.",
    context:
      "Quoted separately by its exact code AC/K20p.",
  },
  {
    slug: "20-kg-t-k20t",
    name: "20 KG (T)",
    type: "storage-pail",
    capacity: { value: 20, unit: "kg" },
    specs: { height: "285 ± 2 mm", bottom: "258 ± 4 mm", gslOfc: "15.133 ltr", weight: "719 gm" },
    applications: ["paint"],
    codes: { plain: "AC/K20T" },
    locks: ["Outer Lock"],
    lids: ["Pail containers with tinting cap"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/k20t.webp",
    imageAlt: "ASIR 20 KG (T) storage pail container (AC/K20t)",
    summary:
      "Bulk 20 KG weight-marked pail with tinting cap (AC/K20t). Brimful volume: 15.572 ltr.",
    context:
      "Quoted separately by its exact code AC/K20t.",
    featured: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Derived selectors — components never hard-code product facts               */
/* -------------------------------------------------------------------------- */

export const getApplication = (slug: ApplicationSlug) =>
  applications.find((application) => application.slug === slug);

/** Lid options derived from the codes supplied for the container. */
export const lidsFor = (product: Product): LidType[] => {
  return product.lids;
};

/** Printing types available for the container. Food containers support IML only. */
export const printingTypesFor = (product: Product): string[] =>
  product.applications.includes("food")
    ? ["IML"]
    : ["Screen Printing", "Heat Transfer", "IML"];

/** All product codes for a container, e.g. ["P20ap", "P20at"]. */
export const codesFor = (product: Product) =>
  [product.codes.plain, product.codes.tin].filter(Boolean) as string[];

/** Colour availability: product override first, otherwise the application rule. */
export const colorsFor = (product: Product): ColorName[] => {
  if (product.colorsOverride) return product.colorsOverride;
  const allowed = new Set<ColorName>();
  product.applications.forEach((application) => {
    COLORS_BY_APPLICATION[application].forEach((color) => allowed.add(color));
  });
  return colorOptions.filter((color) => allowed.has(color));
};

export const applicationsFor = (product: Product) =>
  applications.filter((application) => product.applications.includes(application.slug));

/** "500 ml" · "10 L" · "20 kg" */
export const capacityDisplay = (product: Product) =>
  `${product.capacity.value} ${product.capacity.unit}`;

export const capacityLabel = (product: Product) => capacityDisplay(product);

/** Compact label used in dense index rows. */
export const capacitiesLabel = (product: Product) => capacityDisplay(product);

/**
 * Exact product display name.
 */
export const productDisplayName = (product: Product) => product.name;

export const typeName = (slug: ProductTypeSlug) =>
  productTypes.find((type) => type.slug === slug)?.name ?? slug;

export const typeNote = (slug: ProductTypeSlug) =>
  productTypes.find((type) => type.slug === slug)?.note ?? "";

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);

export const getRelatedProducts = (product: Product, limit = 3) =>
  products
    .filter((candidate) => candidate.slug !== product.slug)
    .map((candidate) => {
      const sharedApplications = candidate.applications.filter((application) =>
        product.applications.includes(application),
      ).length;
      const sameType = candidate.type === product.type ? 2 : 0;
      const sameUnit = candidate.capacity.unit === product.capacity.unit ? 1 : 0;
      return { candidate, score: sharedApplications * 3 + sameType + sameUnit };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);

export const productsInApplication = (slug: ApplicationSlug) =>
  products.filter((product) => product.applications.includes(slug));

export const applicationCount = (slug: ApplicationSlug) => productsInApplication(slug).length;

/** Distinct capacities, litres/ml first (ascending), then kilograms. */
export const capacityOptions = (() => {
  const seen = new Map<
    string,
    { value: number; unit: CapacityUnit; label: string; count: number }
  >();

  products.forEach((product) => {
    const key = `${product.capacity.value}-${product.capacity.unit}`;
    const entry = seen.get(key);
    if (entry) {
      entry.count += 1;
    } else {
      seen.set(key, {
        value: product.capacity.value,
        unit: product.capacity.unit,
        label: capacityDisplay(product),
        count: 1,
      });
    }
  });

  const order: Record<CapacityUnit, number> = { ml: 0, L: 1, kg: 2 };
  const normalise = (option: { value: number; unit: CapacityUnit }) =>
    option.unit === "ml" ? option.value / 1000 : option.value;

  return [...seen.values()].sort((a, b) => {
    if (a.unit !== b.unit) return order[a.unit] - order[b.unit];
    return normalise(a) - normalise(b);
  });
})();

/** Filter option sets, limited to values that actually exist in the data. */
export const filterOptions = {
  applications: applications.map((application) => ({
    value: application.slug,
    label: application.name,
    count: applicationCount(application.slug),
  })),
  types: productTypes
    .map((type) => ({
      value: type.slug,
      label: type.name,
      count: products.filter((product) => product.type === type.slug).length,
      note: type.note,
    }))
    .filter((type) => type.count > 0),
  capacities: capacityOptions,
  names: (() => {
    const seen = new Map<string, { value: string; label: string; count: number }>();
    products.forEach((p) => {
      const entry = seen.get(p.name);
      if (entry) {
        entry.count += 1;
      } else {
        seen.set(p.name, { value: p.name, label: p.name, count: 1 });
      }
    });
    return [...seen.values()];
  })(),
  lids: lidOptions
    .map((lid) => ({
      value: lid,
      label: lid,
      count: products.filter((product) => lidsFor(product).includes(lid)).length,
    }))
    .filter((lid) => lid.count > 0),
  locks: lockOptions
    .map((lock) => ({
      value: lock,
      label: lock,
      count: products.filter((product) => product.locks.includes(lock)).length,
    }))
    .filter((lock) => lock.count > 0),
  colors: colorOptions
    .map((color) => ({
      value: color,
      label: color,
      count: products.filter((product) => colorsFor(product).includes(color)).length,
    }))
    .filter((color) => color.count > 0),
};

/** Range-wide counters used in copy, counters and metadata. */
export const rangeStats = {
  products: products.length,
  codes: products.reduce((total, product) => total + codesFor(product).length, 0),
  applications: applications.length,
  capacities: capacityOptions.length,
  /** Containers that exist in both plain and tinned finishes. */
  dualFinish: products.filter((product) => Boolean(product.codes.tin)).length,
  interlock: products.filter((product) => product.locks.includes("Inner Lock")).length,
};

/** Every code in the range — used by the code search. */
export const allCodes = products.flatMap((product) =>
  codesFor(product).map((code) => ({ code, product })),
);

/** Lid / closure detail image derived from product code, application, and capacity. */
export const lidImageFor = (product: Product): string => {
  const code = product.codes.plain.trim().toLowerCase();
  const isPaintOrLubeOrAgro =
    product.applications.includes("paint") ||
    product.applications.includes("lube") ||
    product.applications.includes("agro");

  if (!isPaintOrLubeOrAgro) {
    // Food containers: orange for spout lid, green for plain lid
    if (product.applications.includes("food")) {
      return product.lids.includes("Spout lid") || code.endsWith("s")
        ? "/images/products/product-images/orange.webp"
        : "/images/products/product-images/green.webp";
    }
    return "/images/detail/lid-tind.jpg";
  }

  // Tint lid for product codes ending with "t"
  if (code.endsWith("t")) {
    return "/images/products/product-images/red.webp";
  }

  // Round spout lid (e.g. AC/F15s) uses red.webp
  if (product.lids.includes("Spout lid") || code.endsWith("s")) {
    return "/images/products/product-images/red.webp";
  }

  // Blue plain lid for 500 ml, 1 L, and 4 L paint/lube models
  const isBlueSize =
    (product.capacity.value === 500 && product.capacity.unit === "ml") ||
    (product.capacity.value === 1 && product.capacity.unit === "L") ||
    (product.capacity.value === 4 && product.capacity.unit === "L");

  if (isBlueSize && (product.applications.includes("paint") || product.applications.includes("lube"))) {
    return "/images/products/product-images/blue.webp";
  }

  // Yellow plain lid for all other plain paint, lube, and agro models
  return "/images/products/product-images/yellow.webp";
};

/** 3rd product detail image mapped directly from the product's plain code. */
export const thirdImageFor = (product: Product): string => {
  const filename = product.codes.plain.trim().replace(/\//g, "_");
  return `/images/products/third/${filename}.webp`;
};
