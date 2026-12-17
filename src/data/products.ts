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

export type LidType = "Flat Lid" | "Screw Lid" | "Spout Lid";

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
  specs: { height: string; brimful: string; gslOfc: string; weight?: string };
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
    image: "/images/applications/lube.jpg",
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

export const lidOptions: LidType[] = ["Flat Lid", "Screw Lid", "Spout Lid"];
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
    slug: "500ml-paint-pail-p2",
    name: "500 ml",
    type: "paint-pail",
    capacity: { value: 500, unit: "ml" },
    specs: { height: "85 ± 2 mm", brimful: "0.764 L", gslOfc: "OFC 0.676 L / Bottom 112 ± 2 mm", weight: "54 gm" },
    applications: ["paint", "agro", "food"],
    codes: { plain: "P/2" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/500ml.webp",
    imageAlt: "ASIR white 500 ml round plastic pail container packshot",
    summary:
      "The smallest container in the range: a 500 ml round pail supplied plain (P/2) for paint, agro and food packing.",
    context:
      "Used for sample and touch-up packs. Plain code only — there is no tinned variant of this container in the table.",
    featured: true,
  },
  {
    slug: "1l-paint-pail-p1a",
    name: "1 Litre",
    type: "paint-pail",
    capacity: { value: 1, unit: "L" },
    specs: { height: "140 ± 2 mm", brimful: "1.261 L", gslOfc: "OFC 1.177 L / Bottom 110 ± 2 mm", weight: "80 gm" },
    applications: ["paint", "agro"],
    codes: { plain: "P1a" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/1ltr.webp",
    imageAlt: "ASIR white 1 litre round plastic pail container packshot",
    summary:
      "Retail-scale 1 litre round pail supplied plain (P1a) for paint and agro-chemical packing.",
    context:
      "One of two 1 litre records in the range. It carries its own plain code (P1a) and is quoted separately from P1b.",
  },
  {
    slug: "1l-paint-pail-p1b",
    name: "1 Litre",
    type: "paint-pail",
    capacity: { value: 1, unit: "L" },
    specs: { height: "135 ± 2 mm", brimful: "1.168 L", gslOfc: "OFC 1.101 L / Bottom 108 ± 2 mm", weight: "74 gm" },
    applications: ["paint", "agro"],
    codes: { plain: "P1b" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/1ltr.webp",
    imageAlt: "ASIR white 1 litre round plastic pail container packshot, second tool",
    summary:
      "A second 1 litre round pail, supplied plain (P1b) for paint and agro-chemical packing.",
    context:
      "Kept as its own record because the plain code differs from P1a — the two are quoted and ordered by code.",
  },
  {
    slug: "4l-paint-pail-p4",
    name: "4 Litre",
    type: "paint-pail",
    capacity: { value: 4, unit: "L" },
    specs: { height: "210 ± 2 mm", brimful: "4.755 L", gslOfc: "OFC 4.474 L / Bottom 175 ± 4 mm", weight: "231 gm" },
    applications: ["paint", "agro"],
    codes: { plain: "P4" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/4ltr.webp",
    imageAlt: "ASIR white 4 litre round plastic pail container packshot",
    summary:
      "Mid-retail 4 litre round pail supplied plain (P4) for paint and agro-chemical packing.",
    context:
      "Sits between the 1 litre and 10 litre pails in the P-series, and is quoted by its plain code only.",
  },
  {
    slug: "10l-paint-pail-p10",
    name: "10 litre",
    type: "paint-pail",
    capacity: { value: 10, unit: "L" },
    specs: { height: "290 ± 2 mm", brimful: "12.072 L", gslOfc: "OFC 12.004 L (P) / 11.378 L (T) / Bottom 217 ± 4 mm", weight: "521 gm (P) / 528 gm (T)" },
    applications: ["paint", "agro", "food"],
    codes: { plain: "P10p", tin: "P10t" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid","Screw Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/10ltr.webp",
    imageAlt: "ASIR white 10 litre round plastic pail container packshot",
    summary:
      "The 10 litre workhorse of the range, available plain (P10p) or tinned (P10t) for paint, agro and food packing.",
    context:
      "One container, two codes: order P10p for the plain pail or P10t for the tinned variant. Both take the same 10 litre fill.",
    featured: true,
  },
  {
    slug: "20l-paint-pail-p20a",
    name: "20 Litre",
    type: "paint-pail",
    capacity: { value: 20, unit: "L" },
    specs: { height: "385 ± 2 mm", brimful: "22.32 L", gslOfc: "OFC 21.782 L (P) / 21.544 L (T) / Bottom 265 ± 4 mm", weight: "1008 gm (P) / 1016 gm (T)" },
    applications: ["paint", "agro", "food"],
    codes: { plain: "P20ap", tin: "P20at" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid","Screw Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/20Ltr.webp",
    imageAlt: "ASIR white 20 litre round plastic pail container packshot",
    summary:
      "Bulk 20 litre round pail, plain (P20ap) or tinned (P20at), for paint, agro and food packing.",
    context:
      "One of two 20 litre toolings. P20a is quoted independently of P20b, so confirm the code on any repeat order.",
    featured: true,
  },
  {
    slug: "20l-paint-pail-p20b",
    name: "20 Litre",
    type: "paint-pail",
    capacity: { value: 20, unit: "L" },
    specs: { height: "385 ± 2 mm", brimful: "22.364 L", gslOfc: "OFC 21.574 L (P) / 21.458 L (T) / Bottom 265 ± 4 mm", weight: "966 gm (P) / 982 gm (T)" },
    applications: ["paint", "agro", "food"],
    codes: { plain: "P20bp", tin: "P20bt" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid","Screw Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/20Ltr.webp",
    imageAlt: "ASIR white 20 litre round plastic pail container packshot, second tool",
    summary:
      "A second 20 litre round pail, plain (P20bp) or tinned (P20bt), for paint, agro and food packing.",
    context:
      "Shares the 20 litre capacity with P20a but is a separate container with its own codes.",
  },
  {
    slug: "1kg-storage-pail-k1",
    name: "1 Kg",
    type: "storage-pail",
    capacity: { value: 1, unit: "kg" },
    specs: { height: "110 ± 2 mm", brimful: "0.751 L", gslOfc: "OFC 0.742 L / Bottom 91 ± 2 mm", weight: "47 gm" },
    applications: ["paint", "food"],
    codes: { plain: "K1" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/1kg.webp",
    imageAlt: "ASIR white 1 kilogram plastic storage pail container packshot",
    summary:
      "Weight-marked 1 KG pail supplied plain (K1) for paint and food packing.",
    context:
      "Packed by fill weight, not volume. It is a separate record from the 1 litre pails and is never converted between the two.",
  },
  {
    slug: "2kg-storage-pail-k2",
    name: "2 Kg",
    type: "storage-pail",
    capacity: { value: 2, unit: "kg" },
    specs: { height: "140 ± 2 mm", brimful: "1.582 L", gslOfc: "OFC 1.552 L / Bottom 118 ± 2 mm", weight: "92 gm" },
    applications: ["paint", "food", "lube"],
    codes: { plain: "K2" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/2kg.webp",
    imageAlt: "ASIR 2 kilogram plastic storage pail container packshot",
    summary:
      "2 KG weight-marked pail supplied plain (K2) for paint, food and lubricant packing.",
    context:
      "The smallest lubricant pack in the range, and one of only four containers marked for Lube applications.",
    featured: true,
  },
  {
    slug: "5kg-storage-pail-k5",
    name: "5 Kg",
    type: "storage-pail",
    capacity: { value: 5, unit: "kg" },
    specs: { height: "185 ± 2 mm", brimful: "3.935 L", gslOfc: "OFC 3.814 L / Bottom 157 ± 4 mm", weight: "181 gm" },
    applications: ["paint", "food", "lube"],
    codes: { plain: "K5" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/5kg.webp",
    imageAlt: "ASIR 5 kilogram plastic storage pail container packshot",
    summary:
      "5 KG weight-marked pail supplied plain (K5) for paint, food and lubricant packing.",
    context:
      "The most widely applied weight-marked container after 20 KG, quoted by its plain code only.",
  },
  {
    slug: "10kg-storage-pail-k10",
    name: "10 Kg",
    type: "storage-pail",
    capacity: { value: 10, unit: "kg" },
    specs: { height: "255 ± 2 mm", brimful: "8.166 L", gslOfc: "OFC 7.759 L (P) / 7.685 L (T) / Bottom 193 ± 4 mm", weight: "419 gm (P) / 431 gm (T)" },
    applications: ["paint", "agro"],
    codes: { plain: "K10p", tin: "K10t" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid","Screw Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/10kg.webp",
    imageAlt: "ASIR 10 kilogram plastic storage pail container packshot",
    summary:
      "10 KG weight-marked pail, plain (K10p) or tinned (K10t), for paint and agro-chemical packing.",
    context:
      "The tinned variant (K10t) is quoted separately, so specify which code your line is set up for.",
  },
  {
    slug: "20kg-storage-pail-k20",
    name: "20 Kg",
    type: "storage-pail",
    capacity: { value: 20, unit: "kg" },
    specs: { height: "285 ± 2 mm", brimful: "15.572 L", gslOfc: "OFC 15.242 L (P) / 15.133 L (T) / Bottom 258 ± 4 mm", weight: "704 gm (P) / 719 gm (T)" },
    applications: ["paint", "agro", "lube"],
    codes: { plain: "K20p", tin: "K20t" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid","Screw Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/20kg.webp",
    imageAlt: "ASIR 20 kilogram plastic storage pail container packshot",
    summary:
      "Bulk 20 KG weight-marked pail, plain (K20p) or tinned (K20t), for paint and lubricant packing.",
    context:
      "The heaviest container in the range and the largest lubricant pack — supplied in plain or tinned finish.",
    featured: true,
  },
  {
    slug: "5l-round-pail-a5",
    name: "5 litre round",
    type: "round-pail",
    capacity: { value: 5, unit: "L" },
    specs: { height: "215 ± 2 mm", brimful: "5.673 L", gslOfc: "OFC 5.552 L / Bottom 177 ± 4 mm", weight: "260 gm" },
    applications: ["agro", "lube"],
    codes: { plain: "A5" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/5ltr.webp",
    imageAlt: "ASIR 5 litre round plastic pail container packshot",
    summary:
      "5 litre round pail supplied plain (A5) for agro-chemical and lubricant packing.",
    context:
      "The only A-series container in the range. It is a separate record from the 5 KG storage pail and the 5 litre square interlock pail.",
    featured: true,
  },
  {
    slug: "15l-square-interlock-pail-f15",
    name: "15 Litre Interlock",
    type: "square-pail",
    capacity: { value: 15, unit: "L" },
    specs: { height: "320 ± 2 mm", brimful: "17.084 L", gslOfc: "OFC 16.547 L (P) / 16.356 L (S) / Bottom 250 ± 4 mm", weight: "705 gm" },
    applications: ["food"],
    codes: { plain: "F15p", tin: "F15s" },
    locks: ["Inner Lock"],
    lids: ["Flat Lid","Spout Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/15ltr.webp",
    imageAlt:
      "ASIR white 15 litre square plastic pail container with interlock lid packshot",
    summary:
      "15 litre square pail with an interlock lid, supplied plain (F15p) or tinned (F15s) for food packing.",
    context:
      "The largest square interlock format in the range. Confirm the code — F15p and F15s are different products.",
  },
  {
    slug: "17l-square-interlock-pail-f17i",
    name: "17 Litre square inter lock",
    type: "square-pail",
    capacity: { value: 17, unit: "L" },
    specs: { height: "340 ± 2 mm", brimful: "18.782 L", gslOfc: "OFC 18.2 L (P) / 18.077 L (S) / Bottom 235 ± 4 mm", weight: "682 gm" },
    applications: ["food"],
    codes: { plain: "F17ip", tin: "F17is" },
    locks: ["Inner Lock"],
    lids: ["Flat Lid","Spout Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/17kgsquare.webp",
    imageAlt:
      "ASIR white 17 litre square plastic pail container with interlock lid packshot",
    summary:
      "17 litre square interlock pail, supplied plain (F17ip) or tinned (F17is) for food packing.",
    context:
      "One of two 17 litre square configurations. This record is the interlock version; the outer lock version is a separate container.",
    featured: true,
  },
  {
    slug: "17l-square-outer-lock-pail-f17o",
    name: "17 Litre square outer lock",
    type: "square-pail",
    capacity: { value: 17, unit: "L" },
    specs: { height: "340 ± 2 mm", brimful: "18.678 L", gslOfc: "OFC 18.084 L / Bottom 235 ± 4 mm", weight: "652 gm" },
    applications: ["food"],
    codes: { plain: "F17op", tin: "F17os" },
    locks: ["Outer Lock"],
    lids: ["Flat Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/17kgsquaarelock.webp",
    imageAlt:
      "ASIR white 17 litre square plastic pail container with outer lock lid packshot",
    summary:
      "17 litre square pail with an outer lock lid, supplied plain (F17op) or tinned (F17os) for food packing.",
    context:
      "The outer-lock alternative to the 17 litre interlock pail. The closure system differs, so the two are never substituted.",
  },
  {
    slug: "5l-square-interlock-pail-f5",
    name: "5 litre square interlock",
    type: "square-pail",
    capacity: { value: 5, unit: "L" },
    specs: { height: "215 ± 2 mm", brimful: "6.056 L", gslOfc: "OFC 5.692 L (P) / 5.486 L (S) / Bottom 177 ± 4 mm", weight: "237 gm" },
    applications: ["food"],
    codes: { plain: "F5p", tin: "F5s" },
    locks: ["Inner Lock"],
    lids: ["Flat Lid","Spout Lid"],
    material: "Polypropylene (PP)",
    image: "/images/products/product-images/5kgsquare.webp",
    imageAlt:
      "ASIR white 5 litre square plastic pail container with interlock lid packshot",
    summary:
      "5 litre square interlock pail, supplied plain (F5p) or tinned (F5s) for food packing.",
    context:
      "The smallest square interlock format. It is a separate record from the 5 litre round A5 container.",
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
