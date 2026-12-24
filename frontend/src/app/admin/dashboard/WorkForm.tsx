"use client";

import { RiCheckLine, RiCloseLine, RiLoader4Line, RiUpload2Line, RiVideoLine } from "@remixicon/react";
import { GalleryUploadField } from "./GalleryUploadField";
import { SingleImageField } from "./ImageUploadField";
import { LabelRow, SectionCard, inputClass, smallButtonClass } from "./SectionCard";
import { formatFileSize, normalizeSocial, normalizeUrl, slugify } from "./formUtils";
import type { FormState, MediaItem, Work } from "./types";

export function WorkForm(props: {
  editingWork: Work | null;
  form: FormState;
  slugTouched: boolean;
  isDirty: boolean;
  isSubmitting: boolean;
  loadingState: string;
  completeSections: number;
  projectInfoChecks: boolean[];
  websitePreviewChecks: boolean[];
  productChecks: boolean[];
  brandingChecks: boolean[];
  licenseChecks: boolean[];
  thumbnailFile: File | null;
  bannerFile: File | null;
  galleryItems: MediaItem[];
  brandLogoFile: File | null;
  clientPhotoFile: File | null;
  websitePreviewFile: File | null;
  productVideoFile: File | null;
  brandingItems: MediaItem[];
  draggingTarget: "gallery" | "branding" | null;
  setThumbnailFile: (f: File | null) => void;
  setBannerFile: (f: File | null) => void;
  setBrandLogoFile: (f: File | null) => void;
  setClientPhotoFile: (f: File | null) => void;
  setWebsitePreviewFile: (f: File | null) => void;
  setProductVideoFile: (f: File | null) => void;
  updateField: (field: keyof FormState, value: string) => void;
  handleTitleChange: (value: string) => void;
  handleSlugChange: (value: string) => void;
  normalizeFieldOnBlur: (field: keyof FormState, normalized: string) => void;
  handleDragOver: (target: "gallery" | "branding") => (e: React.DragEvent) => void;
  handleDragLeave: (e: React.DragEvent) => void;
  handleDrop: (target: "gallery" | "branding") => (e: React.DragEvent) => void;
  handleGallerySelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleBrandingSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  toggleGalleryRemoved: (key: string) => void;
  toggleBrandingRemoved: (key: string) => void;
  moveGalleryItem: (key: string, direction: -1 | 1) => void;
  moveBrandingItem: (key: string, direction: -1 | 1) => void;
  clearedFields: string[];
  toggleClearedField: (field: string, cleared: boolean) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  handleCancel: () => void;
}) {
  const {
    editingWork, form, slugTouched, isDirty, isSubmitting, loadingState, completeSections,
    projectInfoChecks, websitePreviewChecks, productChecks, brandingChecks, licenseChecks,
    thumbnailFile, bannerFile, galleryItems, brandLogoFile, clientPhotoFile, websitePreviewFile,
    productVideoFile, brandingItems, draggingTarget,
    setThumbnailFile, setBannerFile, setBrandLogoFile, setClientPhotoFile, setWebsitePreviewFile,
    setProductVideoFile, updateField, handleTitleChange, handleSlugChange, normalizeFieldOnBlur,
    handleDragOver, handleDragLeave, handleDrop, handleGallerySelect, handleBrandingSelect,
    toggleGalleryRemoved, toggleBrandingRemoved, moveGalleryItem, moveBrandingItem,
    clearedFields, toggleClearedField, handleSubmit, handleCancel,
  } = props;
  return (
          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 style={{ fontFamily: "var(--ff-head)" }} className="text-4xl lg:text-5xl">{editingWork ? "Edit Project" : "New Project"}</h1>
                <p style={{ fontFamily: "var(--ff-body)" }} className="mt-2 text-sm text-black/50">
                  {completeSections} of 5 sections complete. A section shows on the work page only when it is complete.
                </p>
              </div>
              {isDirty ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-black/70">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Unsaved changes
                </span>
              ) : null}
            </div>
            <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full rounded-full bg-[#0022FF] transition-all"
                style={{ width: `${(completeSections / 5) * 100}%` }}
              />
            </div>

            <form onSubmit={handleSubmit} style={{ fontFamily: "var(--ff-body)" }} className="space-y-6">
              <SectionCard
                title="Project Info"
                subtitle="Brand, client, story and review shown at the top of the work page."
                checks={projectInfoChecks}
              >
                <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
                  <div>
                    <LabelRow label="Project Title" required htmlFor="field-title" />
                    <input
                      id="field-title"
                      name="title"
                      type="text"
                      value={form.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      required
                      className={inputClass}
                      placeholder="e.g. Neon Horizon"
                    />
                  </div>
                  <div>
                    <LabelRow label="URL Slug" required htmlFor="field-slug" />
                    <input
                      id="field-slug"
                      name="slug"
                      type="text"
                      value={form.slug}
                      onChange={(e) => handleSlugChange(e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("slug", slugify(form.slug))}
                      required
                      className={inputClass}
                      placeholder="e.g. neon-horizon"
                    />
                    <p className="mt-1.5 text-xs text-black/40">
                      {slugTouched ? "Slug is set manually." : "Slug fills automatically from the title."}
                    </p>
                  </div>
                  <div>
                    <LabelRow label="Pill Text" htmlFor="field-pill" />
                    <input
                      id="field-pill"
                      name="pill"
                      type="text"
                      value={form.pill}
                      onChange={(e) => updateField("pill", e.target.value)}
                      className={inputClass}
                      placeholder="e.g. Case Study"
                    />
                  </div>
                  <div>
                    <LabelRow label="Client Name" htmlFor="field-clientName" />
                    <input
                      id="field-clientName"
                      name="clientName"
                      type="text"
                      value={form.clientName}
                      onChange={(e) => updateField("clientName", e.target.value)}
                      className={inputClass}
                      placeholder="e.g. Acme Corp"
                    />
                  </div>
                  <div>
                    <LabelRow label="Client Type" htmlFor="field-clientType" />
                    <input
                      id="field-clientType"
                      name="clientType"
                      type="text"
                      value={form.clientType}
                      onChange={(e) => updateField("clientType", e.target.value)}
                      className={inputClass}
                      placeholder="e.g. Tech Startup"
                    />
                  </div>
                  <div>
                    <LabelRow label="Services Provided" htmlFor="field-services" />
                    <input
                      id="field-services"
                      name="services"
                      type="text"
                      value={form.services}
                      onChange={(e) => updateField("services", e.target.value)}
                      className={inputClass}
                      placeholder="e.g. Branding, UI/UX, Web Development"
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <LabelRow label="The Brief" count={form.brief.length} htmlFor="field-brief" />
                    <textarea
                      id="field-brief"
                      name="brief"
                      rows={3}
                      value={form.brief}
                      onChange={(e) => updateField("brief", e.target.value)}
                      className={`${inputClass} resize-y`}
                      placeholder="Describe the initial problem or request..."
                    />
                  </div>
                  <div>
                    <LabelRow label="The Big Idea" count={form.bigIdea.length} htmlFor="field-bigIdea" />
                    <textarea
                      id="field-bigIdea"
                      name="bigIdea"
                      rows={3}
                      value={form.bigIdea}
                      onChange={(e) => updateField("bigIdea", e.target.value)}
                      className={`${inputClass} resize-y`}
                      placeholder="Explain the creative approach and execution..."
                    />
                  </div>
                  <div>
                    <LabelRow label="The Result" count={form.result.length} htmlFor="field-result" />
                    <textarea
                      id="field-result"
                      name="result"
                      rows={3}
                      value={form.result}
                      onChange={(e) => updateField("result", e.target.value)}
                      className={`${inputClass} resize-y`}
                      placeholder="Share the final impact and metrics..."
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2">
                  <SingleImageField
                    id="field-brandLogo"
                    label="Brand Logo"
                    file={brandLogoFile}
                    existingUrl={editingWork?.brandLogoUrl}
                    onChange={setBrandLogoFile}
                    removedExisting={clearedFields.includes("brandLogoUrl")}
                    onRemoveExisting={() => toggleClearedField("brandLogoUrl", true)}
                    onRestoreExisting={() => toggleClearedField("brandLogoUrl", false)}
                    previewClassName="h-40 w-full bg-white object-contain p-4"
                  />
                  <SingleImageField
                    id="field-thumbnail"
                    label="Thumbnail Image"
                    required={!editingWork}
                    file={thumbnailFile}
                    existingUrl={editingWork?.thumbnailUrl}
                    onChange={setThumbnailFile}
                    removedExisting={clearedFields.includes("thumbnailUrl")}
                    onRemoveExisting={() => toggleClearedField("thumbnailUrl", true)}
                    onRestoreExisting={() => toggleClearedField("thumbnailUrl", false)}
                    hint="Cover image used in the works list."
                  />
                  <SingleImageField
                    id="field-clientPhoto"
                    label="Photo With Client"
                    file={clientPhotoFile}
                    existingUrl={editingWork?.clientPhotoUrl}
                    onChange={setClientPhotoFile}
                    removedExisting={clearedFields.includes("clientPhotoUrl")}
                    onRemoveExisting={() => toggleClearedField("clientPhotoUrl", true)}
                    onRestoreExisting={() => toggleClearedField("clientPhotoUrl", false)}
                  />
                  <div className="space-y-5">
                    <div>
                      <LabelRow label="Review Name" htmlFor="field-reviewName" />
                      <input
                        id="field-reviewName"
                        name="reviewName"
                        type="text"
                        value={form.reviewName}
                        onChange={(e) => updateField("reviewName", e.target.value)}
                        className={inputClass}
                        placeholder="e.g. Client name"
                      />
                    </div>
                    <div>
                      <LabelRow label="Review Designation" htmlFor="field-reviewDesignation" />
                      <input
                        id="field-reviewDesignation"
                        name="reviewDesignation"
                        type="text"
                        value={form.reviewDesignation}
                        onChange={(e) => updateField("reviewDesignation", e.target.value)}
                        className={inputClass}
                        placeholder="e.g. Founder, Brand"
                      />
                    </div>
                  </div>
                  <div>
                    <LabelRow label="Website Link" htmlFor="field-websiteUrl" />
                    <input
                      id="field-websiteUrl"
                      name="websiteUrl"
                      type="text"
                      value={form.websiteUrl}
                      onChange={(e) => updateField("websiteUrl", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("websiteUrl", normalizeUrl(form.websiteUrl))}
                      className={inputClass}
                      placeholder="e.g. example.com"
                    />
                  </div>
                  <div>
                    <LabelRow label="Instagram Link" htmlFor="field-socialInstagram" />
                    <input
                      id="field-socialInstagram"
                      name="socialInstagram"
                      type="text"
                      value={form.socialInstagram}
                      onChange={(e) => updateField("socialInstagram", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("socialInstagram", normalizeSocial(form.socialInstagram, "instagram"))}
                      className={inputClass}
                      placeholder="e.g. @brand or full link"
                    />
                  </div>
                  <div>
                    <LabelRow label="Facebook Link" htmlFor="field-socialFacebook" />
                    <input
                      id="field-socialFacebook"
                      name="socialFacebook"
                      type="text"
                      value={form.socialFacebook}
                      onChange={(e) => updateField("socialFacebook", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("socialFacebook", normalizeSocial(form.socialFacebook, "facebook"))}
                      className={inputClass}
                      placeholder="e.g. @brand or full link"
                    />
                  </div>
                  <div>
                    <LabelRow label="LinkedIn Link" htmlFor="field-socialLinkedin" />
                    <input
                      id="field-socialLinkedin"
                      name="socialLinkedin"
                      type="text"
                      value={form.socialLinkedin}
                      onChange={(e) => updateField("socialLinkedin", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("socialLinkedin", normalizeSocial(form.socialLinkedin, "linkedin"))}
                      className={inputClass}
                      placeholder="e.g. username or full link"
                    />
                  </div>
                  <div>
                    <LabelRow label="Client Instagram Link" htmlFor="field-clientSocialInstagram" />
                    <input
                      id="field-clientSocialInstagram"
                      name="clientSocialInstagram"
                      type="text"
                      value={form.clientSocialInstagram}
                      onChange={(e) => updateField("clientSocialInstagram", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("clientSocialInstagram", normalizeSocial(form.clientSocialInstagram, "instagram"))}
                      className={inputClass}
                      placeholder="e.g. @client or full link"
                    />
                  </div>
                  <div>
                    <LabelRow label="Client LinkedIn Link" htmlFor="field-clientSocialLinkedin" />
                    <input
                      id="field-clientSocialLinkedin"
                      name="clientSocialLinkedin"
                      type="text"
                      value={form.clientSocialLinkedin}
                      onChange={(e) => updateField("clientSocialLinkedin", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("clientSocialLinkedin", normalizeSocial(form.clientSocialLinkedin, "linkedin"))}
                      className={inputClass}
                      placeholder="e.g. username or full link"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <LabelRow label="Client Review" count={form.clientReview.length} htmlFor="field-clientReview" />
                  <textarea
                    id="field-clientReview"
                    name="clientReview"
                    rows={3}
                    value={form.clientReview}
                    onChange={(e) => updateField("clientReview", e.target.value)}
                    className={`${inputClass} resize-y`}
                    placeholder="Write the client review in their own words..."
                  />
                </div>
              </SectionCard>

              <SectionCard
                title="Website Preview"
                subtitle="Home page preview that scrolls inside its container on the work page."
                checks={websitePreviewChecks}
              >
                <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
                  <SingleImageField
                    id="field-websitePreview"
                    label="Website Home Preview Image"
                    file={websitePreviewFile}
                    existingUrl={editingWork?.websitePreviewUrl}
                    onChange={setWebsitePreviewFile}
                    removedExisting={clearedFields.includes("websitePreviewUrl")}
                    onRemoveExisting={() => toggleClearedField("websitePreviewUrl", true)}
                    onRestoreExisting={() => toggleClearedField("websitePreviewUrl", false)}
                    previewClassName="h-56 w-full object-cover object-top"
                  />
                  <p className="text-sm leading-relaxed text-black/50">
                    Upload a full-height screenshot of the website home page. It is shown inside a
                    scrolling container, so a tall image works best.
                  </p>
                </div>
              </SectionCard>

              <SectionCard
                title="Product"
                subtitle="Product banner, gallery, video and product information."
                checks={productChecks}
              >
                <SingleImageField
                  id="field-banner"
                  label="Banner Image"
                  required={!editingWork}
                  file={bannerFile}
                  existingUrl={editingWork?.bannerUrl}
                  onChange={setBannerFile}
                  removedExisting={clearedFields.includes("bannerUrl")}
                  onRemoveExisting={() => toggleClearedField("bannerUrl", true)}
                  onRestoreExisting={() => toggleClearedField("bannerUrl", false)}
                  previewClassName="h-52 w-full object-cover"
                />

                <div className="mt-5">
                  <GalleryUploadField
                    label="Gallery Images"
                    dropText="Drag &amp; drop gallery files here or click to browse"
                    items={galleryItems}
                    isDragging={draggingTarget === "gallery"}
                    hint="Remove, restore or reorder images. Changes apply when you save."
                    onDragOver={handleDragOver("gallery")}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop("gallery")}
                    onSelect={handleGallerySelect}
                    onToggleRemove={toggleGalleryRemoved}
                    onMove={moveGalleryItem}
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2">
                  <div>
                    <LabelRow label="Product Video File" htmlFor="field-productVideo" />
                    <input
                      id="field-productVideo"
                      type="file"
                      accept="video/*"
                      className="sr-only"
                      onChange={(e) => {
                        setProductVideoFile(e.target.files?.[0] || null);
                        e.target.value = "";
                      }}
                    />
                    {productVideoFile ? (
                      <div className="rounded-md border border-black/15 bg-white px-3 py-3">
                        <div className="flex items-center gap-3">
                          <RiVideoLine className="h-6 w-6 shrink-0 text-black/40" />
                          <p className="min-w-0 flex-1 truncate text-xs text-black/60">
                            <span className="font-medium text-black">{productVideoFile.name}</span> · {formatFileSize(productVideoFile.size)}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <label htmlFor="field-productVideo" className={smallButtonClass}>
                            <RiUpload2Line className="h-3.5 w-3.5" />
                            Replace
                          </label>
                          <button type="button" onClick={() => setProductVideoFile(null)} className={smallButtonClass}>
                            <RiCloseLine className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label
                        htmlFor="field-productVideo"
                        className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-black/20 bg-white px-4 py-6 text-center transition hover:border-[#0022FF]"
                      >
                        <RiVideoLine className="h-6 w-6 text-black/35" />
                        <span className="text-sm font-medium text-black/70">Click to upload video</span>
                        {editingWork?.productVideoUrl ? (
                          <span className="text-xs text-black/40">Current video is present in the link field.</span>
                        ) : null}
                      </label>
                    )}
                  </div>
                  <div>
                    <LabelRow label="Product Video Link" htmlFor="field-productVideoUrlText" />
                    <input
                      id="field-productVideoUrlText"
                      name="productVideoUrlText"
                      type="text"
                      value={form.productVideoUrlText}
                      onChange={(e) => updateField("productVideoUrlText", e.target.value)}
                      onBlur={() => normalizeFieldOnBlur("productVideoUrlText", normalizeUrl(form.productVideoUrlText))}
                      className={inputClass}
                      placeholder="Or paste a video link"
                    />
                    <p className="mt-1.5 text-xs text-black/40">If both a file and a link are given, the uploaded file is used.</p>
                    {editingWork?.productVideoUrl && form.productVideoUrlText ? (
                      <button type="button" onClick={() => updateField("productVideoUrlText", "")} className={`${smallButtonClass} mt-2`}>
                        <RiCloseLine className="h-3.5 w-3.5" />
                        Remove current video
                      </button>
                    ) : editingWork?.productVideoUrl && !form.productVideoUrlText && !productVideoFile ? (
                      <button type="button" onClick={() => updateField("productVideoUrlText", editingWork.productVideoUrl || "")} className={`${smallButtonClass} mt-2`}>
                        Restore current video
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5">
                  <LabelRow label="Product Info" count={form.productInfo.length} htmlFor="field-productInfo" />
                  <textarea
                    id="field-productInfo"
                    name="productInfo"
                    rows={3}
                    value={form.productInfo}
                    onChange={(e) => updateField("productInfo", e.target.value)}
                    className={`${inputClass} resize-y`}
                    placeholder="Write about the product..."
                  />
                </div>
              </SectionCard>

              <SectionCard
                title="Branding Assets"
                subtitle="Logo variations, colors, typography and other brand assets."
                checks={brandingChecks}
              >
                <GalleryUploadField
                  label="Branding Asset Images"
                  dropText="Drag &amp; drop branding assets here or click to browse"
                  items={brandingItems}
                  isDragging={draggingTarget === "branding"}
                  hint="Remove, restore or reorder assets. Changes apply when you save."
                  onDragOver={handleDragOver("branding")}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop("branding")}
                  onSelect={handleBrandingSelect}
                  onToggleRemove={toggleBrandingRemoved}
                  onMove={moveBrandingItem}
                />
              </SectionCard>

              <SectionCard
                title="License Agreement"
                subtitle="What work was done with the client and how it was agreed."
                checks={licenseChecks}
              >
                <LabelRow label="License Agreement" count={form.licenseAgreement.length} htmlFor="field-licenseAgreement" />
                <textarea
                  id="field-licenseAgreement"
                  name="licenseAgreement"
                  rows={5}
                  value={form.licenseAgreement}
                  onChange={(e) => updateField("licenseAgreement", e.target.value)}
                  className={`${inputClass} resize-y`}
                  placeholder="Write what was agreed with the client..."
                />
              </SectionCard>

              <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-black/10 bg-white px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                <div className="flex min-w-0 items-center gap-2 text-xs text-black/60">
                  {isSubmitting ? (
                    <>
                      <RiLoader4Line className="h-4 w-4 shrink-0 animate-spin text-[#0022FF]" />
                      <span className="truncate">{loadingState || "Processing..."}</span>
                    </>
                  ) : isDirty ? (
                    <>
                      <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                      <span>Unsaved changes</span>
                    </>
                  ) : editingWork ? (
                    <>
                      <RiCheckLine className="h-4 w-4 shrink-0 text-[#0022FF]" />
                      <span>No unsaved changes</span>
                    </>
                  ) : (
                    <span>Fill the form and publish when ready.</span>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSubmitting}
                    style={{ fontFamily: "var(--ff-label)" }}
                    className="rounded-md border border-black/20 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:border-black disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{ fontFamily: "var(--ff-label)" }}
                    className="inline-flex items-center gap-2 rounded-md bg-[#0022FF] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-black disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <RiLoader4Line className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : editingWork ? (
                      "Update Project"
                    ) : (
                      "Publish Project"
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
  );
}
