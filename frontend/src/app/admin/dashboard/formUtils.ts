import { supabase } from "../../../lib/supabase";
import type { FormState, Work } from "./types";

export const emptyForm: FormState = {
  title: "",
  slug: "",
  pill: "",
  clientName: "",
  clientType: "",
  services: "",
  brief: "",
  bigIdea: "",
  result: "",
  websiteUrl: "",
  socialInstagram: "",
  socialFacebook: "",
  socialLinkedin: "",
  reviewName: "",
  reviewDesignation: "",
  clientSocialInstagram: "",
  clientSocialLinkedin: "",
  clientReview: "",
  productInfo: "",
  productVideoUrlText: "",
  licenseAgreement: "",
};

export function formFromWork(work: Work): FormState {
  return {
    title: work.title || "",
    slug: work.slug || "",
    pill: work.pill || "",
    clientName: work.clientName || "",
    clientType: work.clientType || "",
    services: work.services || "",
    brief: work.brief || "",
    bigIdea: work.bigIdea || "",
    result: work.result || "",
    websiteUrl: work.websiteUrl || "",
    socialInstagram: work.socialInstagram || "",
    socialFacebook: work.socialFacebook || "",
    socialLinkedin: work.socialLinkedin || "",
    reviewName: work.reviewName || "",
    reviewDesignation: work.reviewDesignation || "",
    clientSocialInstagram: work.clientSocialInstagram || "",
    clientSocialLinkedin: work.clientSocialLinkedin || "",
    clientReview: work.clientReview || "",
    productInfo: work.productInfo || "",
    productVideoUrlText: work.productVideoUrl || "",
    licenseAgreement: work.licenseAgreement || "",
  };
}

export function hasText(value: string | null | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, "")}`;
}

export function normalizeSocial(value: string, platform: "instagram" | "facebook" | "linkedin"): string {
  const trimmed = value.trim().replace(/^@+/, "");
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed) || trimmed.includes(".") || trimmed.includes("/")) {
    return normalizeUrl(trimmed);
  }
  if (platform === "instagram") return `https://instagram.com/${trimmed}`;
  if (platform === "facebook") return `https://facebook.com/${trimmed}`;
  return `https://linkedin.com/in/${trimmed}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function parseBrandingAssets(value: string | null | undefined): Array<{ url: string; name: string }> {
  if (!hasText(value)) return [];
  try {
    const parsed = JSON.parse(value as string);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item: any) => {
        if (typeof item === "string") return { url: item, name: item.split("/").pop() || "Asset" };
        if (item && typeof item.url === "string") return { url: item.url, name: item.name || "Asset" };
        return null;
      })
      .filter(Boolean) as Array<{ url: string; name: string }>;
  } catch {
    return [];
  }
}


export async function uploadFileClientSide(file: File) {
  if (!file || file.size === 0) return null;

  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

  const { error } = await supabase.storage.from('portfolio-media').upload(fileName, file);

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from('portfolio-media').getPublicUrl(fileName);
  return data.publicUrl;
}

