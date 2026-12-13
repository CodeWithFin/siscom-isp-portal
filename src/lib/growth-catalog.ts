export type FieldType = "number" | "text" | "select";

export type CatalogField = {
  k: string;
  l: string;
  t: FieldType;
  v?: string | number;
  min?: number;
  max?: number;
  ph?: string;
  o?: string[];
  optional?: boolean;
};

export type CatalogProduct = {
  id: string;
  name: string;
  who: string;
  desc: string;
  bullets: string[];
  fields: CatalogField[];
  spec: (f: Record<string, string>) => string;
};

export const GROWTH_COUNTIES = [
  "Nairobi",
  "Mombasa",
  "Kisumu",
  "Nakuru",
  "Kiambu",
  "Machakos",
  "Kajiado",
  "Uasin Gishu",
  "Kakamega",
  "Vihiga",
  "Bungoma",
  "Meru",
  "Nyeri",
  "Kericho",
  "Kilifi",
  "Other",
] as const;

export const PAY_PLANS = [
  "Lease, 12 months",
  "Lease, 24 months",
  "Lease, 36 months",
  "Lease to own, 24 months",
  "Lease to own, 36 months",
] as const;

export const GROWTH_PRODUCTS: CatalogProduct[] = [
  {
    id: "colo",
    name: "Data centre colocation",
    who: "Tier III partner data centres",
    desc: "Rack space, power and cross-connects for your core, from 1U to full racks.",
    bullets: ["1U, quarter, half or full rack", "Cross-connects and remote hands"],
    fields: [
      { k: "units", l: "Rack units (U)", t: "number", v: 12, min: 1, max: 84 },
      { k: "power", l: "Power (kW)", t: "number", v: 2, min: 1, max: 30 },
      {
        k: "site",
        l: "Location",
        t: "select",
        o: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"],
      },
    ],
    spec: (f) => `${f.units}U · ${f.power} kW · ${f.site}`,
  },
  {
    id: "tower",
    name: "Towerco",
    who: "Tower and rooftop sites",
    desc: "Space on towers and rooftops for your sector antennas and point-to-point links, with power.",
    bullets: ["Greenfield and rooftop sites", "Power at site"],
    fields: [
      { k: "sites", l: "Number of sites", t: "number", v: 1, min: 1, max: 200 },
      { k: "county", l: "County", t: "select", o: [...GROWTH_COUNTIES] },
      {
        k: "mount",
        l: "Equipment to mount",
        t: "select",
        o: [
          "Sector antennas (PtMP)",
          "Point-to-point links (PtP)",
          "Both",
        ],
      },
    ],
    spec: (f) =>
      `${f.sites} site${f.sites === "1" ? "" : "s"} · ${f.county} · ${f.mount}`,
  },
  {
    id: "pole",
    name: "KPLC pole attachment",
    who: "Aerial fibre routes",
    desc: "Attach your aerial fibre to KPLC poles on authorised routes, with the wayleave paperwork handled.",
    bullets: ["Route survey and wayleave", "Compliant with pole-sharing rules"],
    fields: [
      { k: "poles", l: "Number of poles", t: "number", v: 50, min: 1, max: 5000 },
      { k: "county", l: "County", t: "select", o: [...GROWTH_COUNTIES] },
      {
        k: "route",
        l: "Route",
        t: "text",
        v: "",
        ph: "e.g. Kitengela town to Isinya",
        optional: true,
      },
    ],
    spec: (f) =>
      `${f.poles} poles · ${f.county}${f.route ? ` · ${f.route}` : ""}`,
  },
  {
    id: "fibre",
    name: "Fibre: dark fibre and L2",
    who: "Backbone, backhaul and last mile",
    desc: "Dark fibre pairs you light yourself, or Layer 2 Ethernet transport between your sites.",
    bullets: [
      "Dark fibre by core pair",
      "L2 circuits from 100 Mbps to 10 Gbps",
    ],
    fields: [
      {
        k: "svc",
        l: "Service",
        t: "select",
        o: ["Dark fibre", "L2 transport (Ethernet)"],
      },
      {
        k: "size",
        l: "Cores or bandwidth",
        t: "select",
        o: [
          "2 cores (1 pair)",
          "4 cores (2 pairs)",
          "100 Mbps L2",
          "1 Gbps L2",
          "10 Gbps L2",
        ],
      },
      {
        k: "route",
        l: "A-end to B-end",
        t: "text",
        v: "",
        ph: "e.g. Westlands DC to Rongai POP",
        optional: true,
      },
    ],
    spec: (f) =>
      `${f.svc} · ${f.size}${f.route ? ` · ${f.route}` : ""}`,
  },
  {
    id: "node",
    name: "Network nodes",
    who: "MikroTik · Juniper · Cisco · Huawei · Ubiquiti · Cambium",
    desc: "Routers, switches, OLTs and radios, configured before dispatch.",
    bullets: ["Core, BNG, aggregation and access", "Brand of your choice"],
    fields: [
      {
        k: "brand",
        l: "Brand",
        t: "select",
        o: [
          "MikroTik",
          "Juniper",
          "Cisco",
          "Huawei",
          "Ubiquiti",
          "Cambium",
          "Other",
        ],
      },
      {
        k: "role",
        l: "Role",
        t: "select",
        o: [
          "Core router",
          "BNG / PPPoE concentrator",
          "Aggregation switch",
          "Access switch",
          "OLT (GPON)",
          "Wireless AP or sector radio",
          "CPEs",
        ],
      },
      {
        k: "model",
        l: "Model",
        t: "text",
        v: "",
        ph: "e.g. CCR2116, MX204",
        optional: true,
      },
      { k: "qty", l: "Quantity", t: "number", v: 2, min: 1, max: 10000 },
    ],
    spec: (f) =>
      `${f.qty} × ${f.brand} ${f.role}${f.model ? ` (${f.model})` : ""}`,
  },
];

export type CartItem = {
  id: string;
  productId: string;
  config: Record<string, string>;
  plan: string;
};

export function getProduct(id: string) {
  return GROWTH_PRODUCTS.find((p) => p.id === id);
}

export function defaultConfig(productId: string): Record<string, string> {
  const product = getProduct(productId);
  if (!product) return {};
  const out: Record<string, string> = {};
  for (const field of product.fields) {
    if (field.t === "select") out[field.k] = field.o?.[0] ?? "";
    else out[field.k] = String(field.v ?? "");
  }
  return out;
}

export function itemSpec(item: CartItem): string {
  const product = getProduct(item.productId);
  if (!product) return "Unknown item";
  return product.spec(item.config);
}

/** Monthly collections ≈ active subscribers × ARPU */
export function collections(subs: number, arpu: number): number {
  return (subs || 0) * (arpu || 0);
}

/** Billing finance indicative limit ≈ 96% of monthly collections, stepped to KES 50k */
export function indicativeBilling(subs: number, arpu: number): {
  lim: number;
  c: number;
} | null {
  const c = collections(subs, arpu);
  if (!c) return null;
  const lim = Math.max(
    100_000,
    Math.min(10_000_000, Math.round((c * 0.96) / 50_000) * 50_000),
  );
  return c * 0.96 < 100_000 ? { lim: 0, c } : { lim, c };
}

export function generateGrowthRef(
  kind: "ISP" | "BF" | "WC" | "REQ" = "ISP",
): string {
  const d = new Date();
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${kind}-${stamp}-${suffix}`;
}
