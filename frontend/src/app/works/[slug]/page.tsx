import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  RiArrowRightUpLine,
  RiFacebookFill,
  RiInstagramLine,
  RiLinkedinFill,
} from "@remixicon/react";
import { supabase } from "../../../lib/supabase";
import WebsitePreview from "@/components/WebsitePreview";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function has(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function parseList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => has(item));
  }
  if (has(value)) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => has(item));
      }
    } catch {
      return [value];
    }
  }
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data: workList } = await supabase
    .from("works")
    .select("title, brief, banner_url")
    .eq("slug", slug);

  const work = workList?.[0];

  if (!work) {
    return {
      title: "Work Not Found",
    };
  }

  return {
    title: work.title,
    description: work.brief || `${work.title} case study by MAVIIMEDIA`,
    openGraph: {
      title: work.title,
      description: work.brief || `${work.title} case study by MAVIIMEDIA`,
      images: work.banner_url
        ? [
            {
              url: work.banner_url,
              width: 1200,
              height: 630,
              alt: work.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: work.title,
      description: work.brief || `${work.title} case study by MAVIIMEDIA`,
      images: work.banner_url ? [work.banner_url] : [],
    },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;

  const { data: workList } = await supabase.from("works").select("*").eq("slug", slug);
  const work = workList?.[0];

  if (!work) {
    notFound();
  }

  const { data: gallery } = await supabase.from("work_media").select("*").eq("work_id", work.id);
  const galleryImages = (gallery || []).filter((media: any) => has(media.image_url));
  const brandingAssets = parseList(work.branding_assets);

  const socials = [
    { url: work.social_instagram, label: "Instagram", Icon: RiInstagramLine },
    { url: work.social_facebook, label: "Facebook", Icon: RiFacebookFill },
    { url: work.social_linkedin, label: "LinkedIn", Icon: RiLinkedinFill },
  ].filter((item) => has(item.url));

  const clientSocials = [
    { url: work.client_social_instagram, label: "Client Instagram", Icon: RiInstagramLine },
    { url: work.client_social_linkedin, label: "Client LinkedIn", Icon: RiLinkedinFill },
  ].filter((item) => has(item.url));

  const showProjectInfo =
    has(work.title) &&
    has(work.pill) &&
    has(work.brand_logo_url) &&
    has(work.client_name) &&
    has(work.client_type) &&
    has(work.services) &&
    has(work.brief) &&
    has(work.big_idea) &&
    has(work.result) &&
    has(work.website_url) &&
    socials.length > 0 &&
    has(work.client_photo_url) &&
    has(work.client_review) &&
    has(work.review_name) &&
    has(work.review_designation) &&
    clientSocials.length > 0;

  const showWebsitePreview = has(work.website_preview_url);

  const showProduct =
    has(work.banner_url) &&
    galleryImages.length > 0 &&
    has(work.product_video_url) &&
    has(work.product_info);

  const showBranding = brandingAssets.length > 0;

  const showLicense = has(work.license_agreement);

  return (
    <main className="overflow-x-clip bg-white text-black">
      <nav id="breadcrumb" className="bc-container !border-b-0 px-6 lg:px-10">
        <div className="mavii_wrap">
          <ol className="bc-list">
            <li className="bc-item">
              <Link href="/works" className="bc-link">
                work
              </Link>
            </li>
            <li className="bc-item">
              <span className="bc-current">{work.title.toLowerCase()}</span>
            </li>
          </ol>
        </div>
      </nav>

      <section id="client-info" className="ci-section px-6 lg:px-10">
        <div className="mavii_wrap">
          <header className="ci-header">
            <div className="ci-title-wrapper !mb-12 flex-col !items-start !gap-4 sm:flex-row sm:!items-center sm:!gap-5">
              <h1 className="ci-main-title">{work.title}</h1>
              {has(work.pill) && <span className="ci-pill !border-0">{work.pill}</span>}
            </div>
          </header>

          {showProjectInfo && (
            <>
              <div className="ci-grid md:grid-cols-3! md:gap-10!">
                <div className="ci-col min-w-0">
                  <div className="ci-group">
                    <span className="ci-label">Client</span>
                    <p className="ci-value">{work.client_name}</p>
                  </div>
                  <div className="ci-group">
                    <span className="ci-label">Type of Client</span>
                    <p className="ci-value">{work.client_type}</p>
                  </div>
                  <div className="ci-group">
                    <span className="ci-label">Services</span>
                    <p className="ci-value">{work.services}</p>
                  </div>
                </div>

                <div className="ci-col min-w-0">
                  <div className="ci-group">
                    <span className="ci-label">Brief</span>
                    <p className="ci-value">{work.brief}</p>
                  </div>
                  <div className="ci-group">
                    <span className="ci-label">The Big Idea</span>
                    <p className="ci-value">{work.big_idea}</p>
                  </div>
                </div>

                <div className="ci-col min-w-0">
                  <div className="ci-group">
                    <span className="ci-label">Result</span>
                    <p className="ci-value">{work.result}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 sm:justify-start sm:gap-8">
                <img
                  src={work.brand_logo_url}
                  alt={`${work.title} logo`}
                  className="h-14 w-32 shrink-0 object-contain object-left sm:w-36"
                />
                <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <a
                    href={work.website_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium tracking-wider text-[#0022FF]"
                  >
                    Visit Website
                    <RiArrowRightUpLine size={16} className="shrink-0" />
                  </a>
                  <div className="flex items-center gap-4">
                    {socials.map(({ url, label, Icon }) => (
                      <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="text-black"
                      >
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-14 grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-14">
                <img
                  src={work.client_photo_url}
                  alt={`Photo with ${work.review_name}`}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="min-w-0">
                  <span className="ci-label">Client Review</span>
                  <p className="ci-value">{work.client_review}</p>
                  <p className="ci-value" style={{ marginTop: 24 }}>
                    {work.review_name}
                  </p>
                  <p className="ci-value text-[#6e6e6e]">{work.review_designation}</p>
                  <div className="mt-6 flex items-center gap-4">
                    {clientSocials.map(({ url, label, Icon }) => (
                      <a
                        key={label}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="text-black"
                      >
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {showWebsitePreview && (
        <section className="work-section px-6 !py-10 text-center lg:px-10 lg:!py-14">
          <div className="mavii_wrap">
            <h2 className="wrk-label text-center">WEBSITE</h2>
            <div className="mt-8 lg:mt-10">
              <WebsitePreview src={work.website_preview_url} alt={`${work.title} website`} />
            </div>
          </div>
        </section>
      )}

      {showProduct && (
        <section className="work-section px-6 !py-10 text-center lg:px-10 lg:!py-14">
          <div className="mavii_wrap">
            <h2 className="wrk-label text-center">PRODUCT</h2>
            <div className="mt-8 flex flex-col items-center gap-5 lg:mt-10 lg:gap-8">
              <img
                src={work.banner_url}
                alt={`${work.title} banner`}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="wrk-grid w-full">
                {galleryImages.map((media: any) => (
                  <div key={media.id} className="wrk-item">
                    <img
                      src={media.image_url}
                      alt={work.title}
                      className="aspect-[16/10] w-full object-cover sm:aspect-[4/3]"
                    />
                  </div>
                ))}
              </div>
              <video
                src={work.product_video_url}
                controls
                playsInline
                preload="metadata"
                className="aspect-[16/9] w-full bg-black object-cover"
              />
              <p className="ci-value max-w-xl text-center">{work.product_info}</p>
            </div>
          </div>
        </section>
      )}

      {showBranding && (
        <section className="work-section px-6 !py-10 text-center lg:px-10 lg:!py-14">
          <div className="mavii_wrap">
            <h2 className="wrk-label text-center">BRANDING ASSETS</h2>
            <div className="mt-8 flex flex-col items-center gap-5 lg:mt-10 lg:gap-8">
              {brandingAssets.map((src, index) => (
                <img
                  key={`${src}-${index}`}
                  src={src}
                  alt={`${work.title} branding asset`}
                  className="aspect-[16/9] w-full object-cover"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {showLicense && (
        <section className="work-section px-6 !pt-10 !pb-16 text-center lg:px-10 lg:!pt-14 lg:!pb-24">
          <div className="mavii_wrap">
            <h2 className="wrk-label text-center">LICENSE AGREEMENT</h2>
            <div className="flex justify-center pt-8 lg:pt-10">
              <p className="ci-value max-w-[672px] text-center">{work.license_agreement}</p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
