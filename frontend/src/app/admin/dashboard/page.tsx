import { redirect } from "next/navigation";
import { supabase } from "../../../lib/supabase";
import { verifySession } from "../../../lib/session";
import ClientDashboard from "./ClientDashboard";

interface WorkData {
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
  gallery: Array<{ id: number; url: string; name: string; displayOrder: number }>;
}

export default async function DashboardPage() {
  const session = await verifySession();
  if (!session) redirect("/admin/login");

  let formattedWorks: WorkData[] = [];
  let errorMessage = null;

  try {
    const { data: allWorks, error: fetchError } = await supabase.from("works").select("*").order("id", { ascending: false });
    
    if (fetchError) {
      throw new Error(fetchError.message);
    }

    const { data: allMedia } = await supabase
      .from("work_media")
      .select("id, work_id, image_url, title, display_order")
      .order("display_order", { ascending: true })
      .order("id", { ascending: true });
    const mediaByWork = new Map<number, Array<{ id: number; url: string; name: string; displayOrder: number }>>();
    (allMedia || []).forEach((media: any) => {
      const list = mediaByWork.get(media.work_id) || [];
      list.push({ id: media.id, url: media.image_url, name: media.title || "Gallery image", displayOrder: media.display_order || list.length + 1 });
      mediaByWork.set(media.work_id, list);
    });

    if (allWorks) {
      formattedWorks = allWorks.map((work: any) => ({
        id: work.id,
        slug: work.slug,
        title: work.title,
        clientName: work.client_name,
        clientType: work.client_type,
        services: work.services,
        brief: work.brief,
        bigIdea: work.big_idea,
        result: work.result,
        bannerUrl: work.banner_url,
        thumbnailUrl: work.thumbnail_url,
        pill: work.pill || "Case Study",
        brandLogoUrl: work.brand_logo_url || null,
        websiteUrl: work.website_url || null,
        socialInstagram: work.social_instagram || null,
        socialFacebook: work.social_facebook || null,
        socialLinkedin: work.social_linkedin || null,
        clientPhotoUrl: work.client_photo_url || null,
        clientReview: work.client_review || null,
        reviewName: work.review_name || null,
        reviewDesignation: work.review_designation || null,
        clientSocialInstagram: work.client_social_instagram || null,
        clientSocialLinkedin: work.client_social_linkedin || null,
        websitePreviewUrl: work.website_preview_url || null,
        productInfo: work.product_info || null,
        productVideoUrl: work.product_video_url || null,
        brandingAssets: work.branding_assets || null,
        licenseAgreement: work.license_agreement || null,
        gallery: mediaByWork.get(work.id) || []
      }));
    }
  } catch (error: any) {
    errorMessage = error.message || "An unexpected error occurred while fetching works";
  }
  
  return <ClientDashboard initialWorks={formattedWorks} fetchError={errorMessage} />;
}