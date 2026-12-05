import { supabase } from "@/integrations/supabase/browser";
import type { Database } from "@/integrations/supabase/types";
import type { CachedQuery } from "@/lib/query";

export type Division = "human_health" | "agrovet";
export type Product = Database["public"]["Tables"]["products"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type AnimalType = Database["public"]["Tables"]["animal_types"]["Row"];
export type Partner = Database["public"]["Tables"]["partners"]["Row"];
export type SitePartner = Pick<Partner, "id" | "name" | "description" | "logo_url" | "website">;
export type Enquiry = Database["public"]["Tables"]["enquiries"]["Row"];
export type ProductWithRefs = Product & {
  categories: Pick<Category, "id" | "name" | "slug"> | null;
  product_animals: { animal_type_id: string }[];
};

export function normalizePartner(partner: SitePartner): SitePartner {
  if (!/^dkt[\s-]*east[\s-]*africa(?:\b|$)/i.test(partner.name.trim())) return partner;
  return {
    ...partner,
    name: "DKT International",
    description:
      partner.description?.replace(/DKT[\s-]*East[\s-]*Africa/gi, "DKT International") ??
      partner.description,
  };
}

export const DIVISION_LABEL: Record<string, string> = {
  human_health: "Human Health",
  agrovet: "Agrovet",
  general: "General",
};

/** Default copy used until the database responds; database values always win. */
export const CONTENT_DEFAULTS: Record<string, string> = {
  hero_headline: "Reliable Healthcare & Agrovet Supply Solutions in Rwanda",
  hero_subtext:
    "Delivering high-quality pharmaceuticals, medical devices, and veterinary products through compliant, efficient, and trusted distribution systems.",
  motto: "One World. One Health. One Solution.",
  company_intro:
    "F-Solutions Ltd is a Rwanda-based company specializing in the importation, and distribution of pharmaceutical equipments and agroveterinary products. We aim to improve access to quality human and agrovet health care products.",
  human_health_hero_intro:
    "Pharmaceuticals, Medical Devices, Diagnostics and Healthcare Supplies for Hospitals, Pharmacies, Clinics, Laboratories and Governmental or Non-Governmental Healthcare Institutions across Rwanda",
  agrovet_hero_intro:
    "Veterinary Medicines, Vaccines and Animal Nutrition Supporting Livestock Production",
  contact_email: "info@fsolutions.rw",
  contact_location: "Kigali, Rwanda",
  contact_phone: "+250 727 553 317",
  contact_whatsapp: "+250 727 553 317",
  contact_address: "37 KG 11 Ave, Near Marine Super Market, Kimironko",
  contact_hours: "Mon–Fri, 9am–5pm",
};

export const contentQuery: CachedQuery<Record<string, string>> = {
  key: "site_content",
  queryFn: async (signal) => {
    const { data, error } = await supabase
      .from("site_content")
      .select("key,value")
      .abortSignal(signal);
    if (error) throw error;
    const map: Record<string, string> = { ...CONTENT_DEFAULTS };
    for (const r of data ?? []) if (r.value !== "" || !(r.key in map)) map[r.key] = r.value;
    return map;
  },
  staleTime: 60_000,
};

export const categoriesQuery: CachedQuery<Category[]> = {
  key: "categories",
  queryFn: async (signal) => {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order")
      .abortSignal(signal);
    if (error) throw error;
    return data;
  },
};

export const animalsQuery: CachedQuery<AnimalType[]> = {
  key: "animal_types",
  queryFn: async (signal) => {
    const { data, error } = await supabase
      .from("animal_types")
      .select("*")
      .order("sort_order")
      .abortSignal(signal);
    if (error) throw error;
    return data;
  },
};

const PRODUCT_SELECT = "*, categories(id,name,slug), product_animals(animal_type_id)";

export const productsQuery = (division?: Division) =>
  ({
    key: `products:public:${division ?? "all"}`,
    queryFn: async (signal) => {
      let q = supabase.from("products").select(PRODUCT_SELECT).eq("published", true).order("name");
      if (division) q = q.eq("division", division);
      const { data, error } = await q.abortSignal(signal);
      if (error) throw error;
      return data as unknown as ProductWithRefs[];
    },
  }) satisfies CachedQuery<ProductWithRefs[]>;

export const productBySlugQuery = (slug: string) =>
  ({
    key: `product:${slug}`,
    queryFn: async (signal) => {
      const { data, error } = await supabase
        .from("products")
        .select(PRODUCT_SELECT)
        .eq("slug", slug)
        .abortSignal(signal)
        .maybeSingle();
      if (error) throw error;
      return data as unknown as ProductWithRefs | null;
    },
  }) satisfies CachedQuery<ProductWithRefs | null>;

const RDA_PARTNER_NAME = "Rwanda Diabetic Association";

const RDA_PARTNER: SitePartner = {
  id: "local-rwanda-diabetic-association",
  name: RDA_PARTNER_NAME,
  description: "Promoting diabetes care and supporting people living with diabetes in Rwanda.",
  logo_url: null,
  website: "https://rwandadiabetes.rw/",
};

export const partnersQuery: CachedQuery<SitePartner[]> = {
  key: "partners:public",
  queryFn: async (signal) => {
    const { data, error } = await supabase
      .from("partners")
      .select("*")
      .eq("visible", true)
      .order("sort_order")
      .abortSignal(signal);
    if (error) throw error;
    const normalizedData = data.map(normalizePartner);
    const rdaIndex = normalizedData.findIndex(
      (partner) => partner.name.trim().toLowerCase() === RDA_PARTNER_NAME.toLowerCase(),
    );
    if (rdaIndex === -1) return [...normalizedData, RDA_PARTNER];
    return normalizedData;
  },
};

export const complianceDocsQuery: CachedQuery<
  Database["public"]["Tables"]["compliance_documents"]["Row"][]
> = {
  key: "compliance_documents:public",
  queryFn: async (signal) => {
    const { data, error } = await supabase
      .from("compliance_documents")
      .select("*")
      .eq("visible", true)
      .order("created_at", { ascending: false })
      .abortSignal(signal);
    if (error) throw error;
    return data;
  },
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

/** Filters a product list by free-text search, category, brand and animal type. */
export function filterProducts(
  list: ProductWithRefs[],
  f: { q?: string; category?: string; brand?: string; animal?: string },
) {
  const q = f.q?.trim().toLowerCase();
  return list.filter((p) => {
    if (q && !`${p.name} ${p.brand ?? ""} ${p.short_description ?? ""}`.toLowerCase().includes(q))
      return false;
    if (f.category && p.category_id !== f.category) return false;
    if (f.brand && (p.brand ?? "") !== f.brand) return false;
    if (f.animal && !p.product_animals.some((a) => a.animal_type_id === f.animal)) return false;
    return true;
  });
}
