"use server";

import { revalidatePath } from "next/cache";
import { supabaseAdmin as supabase } from "../../../lib/supabaseAdmin";
import { verifySession } from "../../../lib/session";


const NEW_FIELD_COLUMNS: Record<string, string> = {
  brandLogoUrl: "brand_logo_url",
  websiteUrl: "website_url",
  socialInstagram: "social_instagram",
  socialFacebook: "social_facebook",
  socialLinkedin: "social_linkedin",
  clientPhotoUrl: "client_photo_url",
  clientReview: "client_review",
  reviewName: "review_name",
  reviewDesignation: "review_designation",
  clientSocialInstagram: "client_social_instagram",
  clientSocialLinkedin: "client_social_linkedin",
  websitePreviewUrl: "website_preview_url",
  productInfo: "product_info",
  productVideoUrl: "product_video_url",
  brandingAssets: "branding_assets",
  licenseAgreement: "license_agreement",
};

function readNewFields(formData: FormData) {
  const values: Record<string, string | null> = {};
  for (const [field, column] of Object.entries(NEW_FIELD_COLUMNS)) {
    const value = formData.get(field) as string | null;
    values[column] = value && value.trim() ? value : null;
  }
  return values;
}

export async function addWork(formData: FormData) {
  const session = await verifySession();
  if (!session) return { error: "Unauthorized" };

  try {
    const slug = formData.get("slug") as string;
    const title = formData.get("title") as string;
    const clientName = formData.get("clientName") as string;
    const clientType = formData.get("clientType") as string;
    const services = formData.get("services") as string;
    const brief = formData.get("brief") as string;
    const bigIdea = formData.get("bigIdea") as string;
    const result = formData.get("result") as string;
    const pill = formData.get("pill") as string;
    
    const bannerUrl = formData.get("bannerUrl") as string;
    const thumbnailUrl = formData.get("thumbnailUrl") as string;
    const galleryDataStr = formData.get("galleryData") as string;

    if (!bannerUrl || !thumbnailUrl) {
      throw new Error("Missing required media URLs from payload");
    }

    const { data: workData, error: workError } = await supabase.from("works").insert([{
      slug,
      title,
      client_name: clientName,
      client_type: clientType,
      services,
      brief,
      big_idea: bigIdea,
      result,
      banner_url: bannerUrl,
      thumbnail_url: thumbnailUrl,
      pill,
      ...readNewFields(formData)
    }]).select("id").single();

    if (workError) {
      throw new Error(workError.message);
    }

    if (galleryDataStr) {
      const galleryItems = JSON.parse(galleryDataStr);
      if (galleryItems.length > 0) {
        const mediaInserts = galleryItems.map((item: any, index: number) => ({
          work_id: workData.id,
          image_url: item.url,
          title: item.name,
          display_order: index + 1
        }));

        const { error: mediaError } = await supabase.from("work_media").insert(mediaInserts);
        
        if (mediaError) {
          throw new Error(mediaError.message);
        }
      }
    }

    revalidatePath("/admin/dashboard");
    revalidatePath("/works");
    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Failed to process work addition" };
  }
}

export async function updateWork(formData: FormData) {
  const session = await verifySession();
  if (!session) return { error: "Unauthorized" };

  try {
    const id = Number(formData.get("id"));
    
    if (!id) {
      throw new Error("Invalid project ID provided");
    }

    const slug = formData.get("slug") as string;
    const title = formData.get("title") as string;
    const clientName = formData.get("clientName") as string;
    const clientType = formData.get("clientType") as string;
    const services = formData.get("services") as string;
    const brief = formData.get("brief") as string;
    const bigIdea = formData.get("bigIdea") as string;
    const result = formData.get("result") as string;
    const pill = formData.get("pill") as string;
    
    const bannerUrl = formData.get("bannerUrl") as string | null;
    const thumbnailUrl = formData.get("thumbnailUrl") as string | null;
    const galleryDataStr = formData.get("galleryData") as string | null;
    const galleryFinalStr = formData.get("galleryFinal") as string | null;

    if (formData.get("removeThumbnail") === "true" && !thumbnailUrl) {
      throw new Error("Thumbnail image is required. Upload a replacement or restore the current image.");
    }
    if (formData.get("removeBanner") === "true" && !bannerUrl) {
      throw new Error("Banner image is required. Upload a replacement or restore the current image.");
    }
    
    const updateData: Record<string, any> = {
      slug,
      title,
      client_name: clientName,
      client_type: clientType,
      services,
      brief,
      big_idea: bigIdea,
      result,
      pill,
      ...readNewFields(formData)
    };

    if (bannerUrl) updateData.banner_url = bannerUrl;
    if (thumbnailUrl) updateData.thumbnail_url = thumbnailUrl;

    const { error: updateError } = await supabase.from("works").update(updateData).eq("id", id);

    if (updateError) {
      throw new Error(updateError.message);
    }

    if (galleryFinalStr) {
      const finalItems = JSON.parse(galleryFinalStr) as Array<
        | { kind: "existing"; id: number }
        | { kind: "new"; url: string; name: string }
      >;
      const { data: existingMedia, error: existingError } = await supabase
        .from("work_media")
        .select("id")
        .eq("work_id", id);
      if (existingError) throw new Error(existingError.message);
      const existingIds = new Set((existingMedia || []).map((media: any) => media.id));
      const keptIds = new Set(
        finalItems.filter((item) => item.kind === "existing").map((item: any) => item.id)
      );
      const removedIds = Array.from(existingIds).filter((mediaId) => !keptIds.has(mediaId));
      if (removedIds.length > 0) {
        const { error: deleteError } = await supabase
          .from("work_media")
          .delete()
          .eq("work_id", id)
          .in("id", removedIds);
        if (deleteError) throw new Error(deleteError.message);
      }
      for (let index = 0; index < finalItems.length; index++) {
        const item = finalItems[index];
        if (item.kind === "existing") {
          if (!existingIds.has(item.id)) continue;
          const { error: orderError } = await supabase
            .from("work_media")
            .update({ display_order: index + 1 })
            .eq("id", item.id)
            .eq("work_id", id);
          if (orderError) throw new Error(orderError.message);
        } else if (item.url) {
          const { error: insertError } = await supabase.from("work_media").insert([{
            work_id: id,
            image_url: item.url,
            title: item.name,
            display_order: index + 1,
          }]);
          if (insertError) throw new Error(insertError.message);
        }
      }
    } else if (galleryDataStr) {
      const galleryItems = JSON.parse(galleryDataStr);
      if (galleryItems.length > 0) {
        const mediaInserts = galleryItems.map((item: any, index: number) => ({
          work_id: id,
          image_url: item.url,
          title: item.name,
          display_order: index + 1
        }));
        const { error: mediaError } = await supabase.from("work_media").insert(mediaInserts);
        if (mediaError) {
          throw new Error(mediaError.message);
        }
      }
    }

    revalidatePath("/admin/dashboard");
    revalidatePath("/works");
    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Failed to process work update" };
  }
}

export async function deleteWork(id: number) {
  const session = await verifySession();
  if (!session) return { error: "Unauthorized" };

  try {
    if (!id) {
      throw new Error("Invalid project ID provided for deletion");
    }

    const { error: mediaError } = await supabase.from("work_media").delete().eq("work_id", id);
    if (mediaError) {
      throw new Error(mediaError.message);
    }

    const { error: workError } = await supabase.from("works").delete().eq("id", id);
    if (workError) {
      throw new Error(workError.message);
    }

    revalidatePath("/admin/dashboard");
    revalidatePath("/works");
    return { success: true };
  } catch (error: any) {
    return { error: error.message || "Failed to process work deletion" };
  }
}