export interface WorkMedia {
  id: number;
  url: string;
  name: string;
  displayOrder: number;
}

export interface MediaItem {
  key: string;
  existingId?: number;
  url?: string;
  name: string;
  file?: File;
  removed?: boolean;
}

export interface Work {
  id: number;
  slug: string;
  title: string;
  clientName: string;
  clientType: string;
  services: string;
  brief: string;
  bigIdea: string;
  result: string;
  bannerUrl: string | null;
  thumbnailUrl: string | null;
  pill: string;
  brandLogoUrl: string | null;
  websiteUrl: string | null;
  socialInstagram: string | null;
  socialFacebook: string | null;
  socialLinkedin: string | null;
  clientPhotoUrl: string | null;
  clientReview: string | null;
  reviewName: string | null;
  reviewDesignation: string | null;
  clientSocialInstagram: string | null;
  clientSocialLinkedin: string | null;
  websitePreviewUrl: string | null;
  productInfo: string | null;
  productVideoUrl: string | null;
  brandingAssets: string | null;
  licenseAgreement: string | null;
  gallery: WorkMedia[];
}

export interface FormState {
  title: string;
  slug: string;
  pill: string;
  clientName: string;
  clientType: string;
  services: string;
  brief: string;
  bigIdea: string;
  result: string;
  websiteUrl: string;
  socialInstagram: string;
  socialFacebook: string;
  socialLinkedin: string;
  reviewName: string;
  reviewDesignation: string;
  clientSocialInstagram: string;
  clientSocialLinkedin: string;
  clientReview: string;
  productInfo: string;
  productVideoUrlText: string;
  licenseAgreement: string;
}
