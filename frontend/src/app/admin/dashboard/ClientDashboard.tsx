"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { addWork, updateWork, deleteWork } from "./actions";
import { logoutAdmin } from "../actions";
import { WorkForm } from "./WorkForm";
import {
  emptyForm,
  formFromWork,
  hasText,
  normalizeSocial,
  normalizeUrl,
  parseBrandingAssets,
  slugify,
  uploadFileClientSide,
} from "./formUtils";
import type { FormState, MediaItem, Work } from "./types";

export default function ClientDashboard({ initialWorks, fetchError }: { initialWorks: Work[], fetchError?: string | null }) {
  const [activeTab, setActiveTab] = useState<"manage" | "form">("manage");
  const [editingWork, setEditingWork] = useState<Work | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingState, setLoadingState] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(fetchError || null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "title-asc" | "title-desc">("newest");
  const [filterType, setFilterType] = useState("All");

  const [form, setForm] = useState<FormState>(emptyForm);
  const [initialForm, setInitialForm] = useState<FormState>(emptyForm);
  const [slugTouched, setSlugTouched] = useState(false);

  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [galleryItems, setGalleryItems] = useState<MediaItem[]>([]);
  const [brandLogoFile, setBrandLogoFile] = useState<File | null>(null);
  const [clientPhotoFile, setClientPhotoFile] = useState<File | null>(null);
  const [websitePreviewFile, setWebsitePreviewFile] = useState<File | null>(null);
  const [productVideoFile, setProductVideoFile] = useState<File | null>(null);
  const [brandingItems, setBrandingItems] = useState<MediaItem[]>([]);
  const [clearedFields, setClearedFields] = useState<string[]>([]);
  const [draggingTarget, setDraggingTarget] = useState<"gallery" | "branding" | null>(null);

  const clientTypes = useMemo(() => {
    const types = new Set(initialWorks.map(w => w.clientType));
    return ["All", ...Array.from(types)];
  }, [initialWorks]);

  const filteredAndSortedWorks = useMemo(() => {
    let result = [...initialWorks];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(w => w.title.toLowerCase().includes(q) || w.clientName.toLowerCase().includes(q));
    }

    if (filterType !== "All") {
      result = result.filter(w => w.clientType === filterType);
    }

    if (sortOrder === "title-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === "title-desc") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    } else {
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [initialWorks, searchQuery, filterType, sortOrder]);

  const clearMessages = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  const resetFormFiles = useCallback((work?: Work | null) => {
    setThumbnailFile(null);
    setBannerFile(null);
    setGalleryItems((work?.gallery || []).map((media) => ({
      key: `existing-${media.id}`,
      existingId: media.id,
      url: media.url,
      name: media.name,
    })));
    setBrandLogoFile(null);
    setClientPhotoFile(null);
    setWebsitePreviewFile(null);
    setProductVideoFile(null);
    setBrandingItems(parseBrandingAssets(work?.brandingAssets).map((asset, index) => ({
      key: `branding-existing-${index}-${asset.url}`,
      url: asset.url,
      name: asset.name,
    })));
    setClearedFields([]);
  }, []);

  const initForm = useCallback((work: Work | null) => {
    const next = work ? formFromWork(work) : emptyForm;
    setForm(next);
    setInitialForm(next);
    setSlugTouched(Boolean(work));
    resetFormFiles(work);
  }, [resetFormFiles]);

  useEffect(() => {
    initForm(editingWork);
  }, [editingWork, initForm]);

  const updateField = (field: keyof FormState, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const toggleClearedField = (field: string, cleared: boolean) => {
    setClearedFields(prev => cleared ? Array.from(new Set([...prev, field])) : prev.filter(item => item !== field));
  };
  const isCleared = (field: string) => clearedFields.includes(field);

  const toggleMediaRemoved = (setter: React.Dispatch<React.SetStateAction<MediaItem[]>>) => (key: string) => {
    setter(prev => prev.flatMap(item => {
      if (item.key !== key) return [item];
      if (!item.existingId && !item.url) return [];
      return [{ ...item, removed: !item.removed }];
    }));
  };
  const moveMediaItem = (setter: React.Dispatch<React.SetStateAction<MediaItem[]>>) => (key: string, direction: -1 | 1) => {
    setter(prev => {
      const index = prev.findIndex(item => item.key === key);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };
  const appendMediaFiles = (setter: React.Dispatch<React.SetStateAction<MediaItem[]>>, files: File[]) => {
    setter(prev => [...prev, ...files.map((file, index) => ({
      key: `new-${Date.now()}-${index}-${file.name}`,
      name: file.name,
      file,
    }))]);
  };

  const handleTitleChange = (value: string) => {
    setForm(prev => ({
      ...prev,
      title: value,
      slug: slugTouched ? prev.slug : slugify(value),
    }));
  };

  const handleSlugChange = (value: string) => {
    setSlugTouched(true);
    updateField("slug", value);
  };

  const normalizeFieldOnBlur = (field: keyof FormState, normalized: string) => {
    setForm(prev => (prev[field] === normalized ? prev : { ...prev, [field]: normalized }));
  };

  const isDirty =
    JSON.stringify(form) !== JSON.stringify(initialForm) ||
    Boolean(
      thumbnailFile ||
      bannerFile ||
      galleryItems.some(item => item.file || item.removed) ||
      galleryItems.map(item => item.key).join(",") !== (editingWork?.gallery || []).map(media => `existing-${media.id}`).join(",") ||
      clearedFields.length > 0 ||
      brandLogoFile ||
      clientPhotoFile ||
      websitePreviewFile ||
      productVideoFile ||
      brandingItems.some(item => item.file || item.removed) ||
      brandingItems.map(item => item.key).join(",") !== parseBrandingAssets(editingWork?.brandingAssets).map((asset, index) => `branding-existing-${index}-${asset.url}`).join(",")
    );


  const projectInfoChecks = [
    hasText(form.title),
    hasText(form.pill),
    Boolean(brandLogoFile || (editingWork?.brandLogoUrl && !isCleared("brandLogoUrl"))),
    hasText(form.clientName),
    hasText(form.clientType),
    hasText(form.services),
    hasText(form.brief),
    hasText(form.bigIdea),
    hasText(form.result),
    hasText(form.websiteUrl),
    [form.socialInstagram, form.socialFacebook, form.socialLinkedin].some(hasText),
    Boolean(clientPhotoFile || (editingWork?.clientPhotoUrl && !isCleared("clientPhotoUrl"))),
    hasText(form.clientReview),
    hasText(form.reviewName),
    hasText(form.reviewDesignation),
    [form.clientSocialInstagram, form.clientSocialLinkedin].some(hasText),
  ];
  const websitePreviewChecks = [Boolean(websitePreviewFile || (editingWork?.websitePreviewUrl && !isCleared("websitePreviewUrl")))];
  const productChecks = [
    Boolean(bannerFile || (editingWork?.bannerUrl && !isCleared("bannerUrl"))),
    galleryItems.some(item => !item.removed),
    Boolean(productVideoFile || hasText(form.productVideoUrlText)),
    hasText(form.productInfo),
  ];
  const brandingChecks = [brandingItems.some(item => !item.removed)];
  const licenseChecks = [hasText(form.licenseAgreement)];
  const sectionChecks = [projectInfoChecks, websitePreviewChecks, productChecks, brandingChecks, licenseChecks];
  const completeSections = sectionChecks.filter(checks => checks.every(Boolean)).length;

  const handleDragOver = useCallback((target: "gallery" | "branding") => (e: React.DragEvent) => {
    e.preventDefault();
    setDraggingTarget(target);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDraggingTarget(null);
  }, []);

  const handleDrop = useCallback((target: "gallery" | "branding") => (e: React.DragEvent) => {
    e.preventDefault();
    setDraggingTarget(null);

    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    if (files.length > 0) {
      if (target === "gallery") {
        appendMediaFiles(setGalleryItems, files);
      } else {
        appendMediaFiles(setBrandingItems, files);
      }
    }
  }, []);

  const handleGallerySelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) appendMediaFiles(setGalleryItems, Array.from(e.target.files));
    e.target.value = "";
  };

  const handleBrandingSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) appendMediaFiles(setBrandingItems, Array.from(e.target.files));
    e.target.value = "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const normalizedForm: FormState = {
      ...form,
      slug: slugify(form.slug),
      websiteUrl: normalizeUrl(form.websiteUrl),
      socialInstagram: normalizeSocial(form.socialInstagram, "instagram"),
      socialFacebook: normalizeSocial(form.socialFacebook, "facebook"),
      socialLinkedin: normalizeSocial(form.socialLinkedin, "linkedin"),
      clientSocialInstagram: normalizeSocial(form.clientSocialInstagram, "instagram"),
      clientSocialLinkedin: normalizeSocial(form.clientSocialLinkedin, "linkedin"),
      productVideoUrlText: normalizeUrl(form.productVideoUrlText),
    };
    setForm(normalizedForm);

    setIsSubmitting(true);
    setLoadingState("Initializing...");
    clearMessages();
    const rawFormData = new FormData(e.currentTarget);

    if (editingWork && isCleared("thumbnailUrl") && !thumbnailFile) {
      setErrorMsg("Thumbnail image is required. Upload a replacement or restore the current image.");
      setIsSubmitting(false);
      setLoadingState("");
      return;
    }
    if (editingWork && isCleared("bannerUrl") && !bannerFile) {
      setErrorMsg("Banner image is required. Upload a replacement or restore the current image.");
      setIsSubmitting(false);
      setLoadingState("");
      return;
    }

    try {
      const processedData = new FormData();
      const textFields = ["title", "slug", "pill", "clientName", "clientType", "services", "brief", "bigIdea", "result"];

      textFields.forEach(field => {
        const val = field === "slug" ? normalizedForm.slug : rawFormData.get(field);
        if (val) processedData.append(field, val as string);
      });

      const newTextFields = ["websiteUrl", "socialInstagram", "socialFacebook", "socialLinkedin", "clientReview", "reviewName", "reviewDesignation", "clientSocialInstagram", "clientSocialLinkedin", "productInfo", "licenseAgreement"];
      newTextFields.forEach(field => {
        const val = normalizedForm[field as keyof FormState];
        processedData.append(field, val ? val : "");
      });

      if (editingWork) {
        processedData.append("id", editingWork.id.toString());
      }

      if (thumbnailFile) {
        setLoadingState("Uploading thumbnail...");
        try {
          const url = await uploadFileClientSide(thumbnailFile);
          if (url) processedData.append("thumbnailUrl", url);
        } catch (err: any) {
          throw new Error(`Thumbnail upload failed: ${err.message}`);
        }
      } else if (!editingWork) {
        throw new Error("Thumbnail image is required");
      } else if (isCleared("thumbnailUrl")) {
        processedData.append("removeThumbnail", "true");
      }

      if (bannerFile) {
        setLoadingState("Uploading banner...");
        try {
          const url = await uploadFileClientSide(bannerFile);
          if (url) processedData.append("bannerUrl", url);
        } catch (err: any) {
          throw new Error(`Banner upload failed: ${err.message}`);
        }
      } else if (!editingWork) {
        throw new Error("Banner image is required");
      } else if (isCleared("bannerUrl")) {
        processedData.append("removeBanner", "true");
      }

      {
        const finalGallery: Array<{ kind: "existing"; id: number } | { kind: "new"; url: string; name: string }> = [];
        const activeGallery = galleryItems.filter(item => !item.removed);
        for (let i = 0; i < activeGallery.length; i++) {
          const item = activeGallery[i];
          if (item.existingId) {
            finalGallery.push({ kind: "existing", id: item.existingId });
          } else if (item.file) {
            setLoadingState(`Uploading gallery item ${i + 1} of ${activeGallery.length}...`);
            try {
              const url = await uploadFileClientSide(item.file);
              if (url) finalGallery.push({ kind: "new", url, name: item.file.name });
            } catch (err: any) {
              throw new Error(`Gallery upload failed on file "${item.file.name}": ${err.message}`);
            }
          }
        }
        if (editingWork) {
          processedData.append("galleryFinal", JSON.stringify(finalGallery));
        } else {
          processedData.append("galleryData", JSON.stringify(finalGallery.filter(item => item.kind === "new")));
        }
      }

      const singleUploads: Array<[File | null, string, string, string | null | undefined]> = [
        [brandLogoFile, "brandLogoUrl", "brand logo", editingWork?.brandLogoUrl],
        [clientPhotoFile, "clientPhotoUrl", "client photo", editingWork?.clientPhotoUrl],
        [websitePreviewFile, "websitePreviewUrl", "website preview", editingWork?.websitePreviewUrl],
        [productVideoFile, "productVideoUrl", "product video", null],
      ];
      for (const [file, field, label, existing] of singleUploads) {
        if (file) {
          setLoadingState(`Uploading ${label}...`);
          try {
            const url = await uploadFileClientSide(file);
            if (url) processedData.append(field, url);
          } catch (err: any) {
            throw new Error(`${label} upload failed: ${err.message}`);
          }
        } else if (existing && !isCleared(field)) {
          processedData.append(field, existing);
        } else {
          processedData.append(field, "");
        }
      }

      if (!productVideoFile) {
        processedData.append("productVideoUrl", normalizedForm.productVideoUrlText ? normalizedForm.productVideoUrlText : "");
      }

      {
        const finalBranding: Array<{ url: string; name: string }> = [];
        const activeBranding = brandingItems.filter(item => !item.removed);
        for (let i = 0; i < activeBranding.length; i++) {
          const item = activeBranding[i];
          if (item.url) {
            finalBranding.push({ url: item.url, name: item.name });
          } else if (item.file) {
            setLoadingState(`Uploading branding asset ${i + 1} of ${activeBranding.length}...`);
            try {
              const url = await uploadFileClientSide(item.file);
              if (url) finalBranding.push({ url, name: item.file.name });
            } catch (err: any) {
              throw new Error(`Branding asset upload failed on file "${item.file.name}": ${err.message}`);
            }
          }
        }
        processedData.append("brandingAssets", finalBranding.length > 0 ? JSON.stringify(finalBranding) : "");
      }

      setLoadingState("Publishing...");

      let result;
      try {
        if (editingWork) {
          result = await updateWork(processedData);
        } else {
          result = await addWork(processedData);
        }
      } catch (err: any) {
        throw new Error(`Database sync failed: ${err.message}`);
      }

      if (result?.error) {
        throw new Error(result.error);
      }

      setSuccessMsg(editingWork ? "Project successfully updated!" : "Project successfully published!");
      setActiveTab("manage");
      setEditingWork(null);
      initForm(null);
    } catch (error) {
      console.error("Submission Error:", error);
      setErrorMsg(error instanceof Error ? error.message : "Failed to process work");
    } finally {
      setIsSubmitting(false);
      setLoadingState("");
    }
  };

  const handleEdit = (work: Work) => {
    clearMessages();
    setEditingWork(work);
    initForm(work);
    setActiveTab("form");
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to permanently delete this work?")) {
      clearMessages();
      try {
        const result = await deleteWork(id);
        if (result?.error) {
          throw new Error(result.error);
        }
        setSuccessMsg("Work successfully deleted!");
      } catch (error) {
        setErrorMsg(error instanceof Error ? error.message : "Failed to delete work");
      }
    }
  };

  const resetForm = () => {
    clearMessages();
    setEditingWork(null);
    initForm(null);
    setActiveTab("form");
  };

  const handleCancel = () => {
    clearMessages();
    setEditingWork(null);
    initForm(null);
    setActiveTab("manage");
  };

  const handleLogout = async () => {
    await logoutAdmin();
  };

  return (
    <div style={{ backgroundColor: "var(--page-bg)", color: "var(--page-ink)" }} className="min-h-[100dvh] flex flex-col md:flex-row">
      <aside className="w-full md:w-64 lg:w-72 border-r border-black/10 p-6 lg:p-10 flex flex-col">
        <div className="mb-16">
          <img src="/assets/Logo-ICON.svg" alt="Maviimedia Logo" className="w-10 mb-6" />
          <p style={{ fontFamily: "var(--ff-body)", color: "var(--pp-muted)" }} className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
            Studio Panel
          </p>
          <p style={{ fontFamily: "var(--ff-body)", color: "var(--pp-muted)" }} className="text-xs opacity-80">
            Centralized command center for managing digital assets, client works, and studio publications.
          </p>
        </div>

        <nav className="flex flex-col gap-4 flex-1">
          <button
            onClick={() => setActiveTab("manage")}
            style={{ fontFamily: "var(--ff-label)" }}
            className={`text-left text-xs uppercase tracking-widest py-2 transition-colors ${activeTab === "manage" ? "text-black" : "text-black/40 hover:text-black/80"}`}
          >
            Manage Works
          </button>
          <button
            onClick={resetForm}
            style={{ fontFamily: "var(--ff-label)" }}
            className={`text-left text-xs uppercase tracking-widest py-2 transition-colors ${activeTab === "form" ? "text-black" : "text-black/40 hover:text-black/80"}`}
          >
            Add New Work
          </button>
        </nav>

        <div className="mt-auto pt-8 border-t border-black/10">
          <button
            onClick={handleLogout}
            style={{ fontFamily: "var(--ff-label)" }}
            className="text-left text-xs uppercase tracking-widest py-2 text-black/40 hover:text-[#c5151b] transition-colors w-full flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Secure Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10 lg:p-16 overflow-y-auto relative">

        {(errorMsg || successMsg) && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
            {errorMsg && (
              <div className="bg-red-900/90 border border-red-500 text-black px-6 py-4 rounded shadow-lg flex justify-between items-center mb-2">
                <p style={{ fontFamily: "var(--ff-body)" }} className="text-sm">{errorMsg}</p>
                <button onClick={() => setErrorMsg(null)} className="text-black/70 hover:text-black">&times;</button>
              </div>
            )}
            {successMsg && (
              <div className="bg-emerald-900/90 border border-emerald-500 text-black px-6 py-4 rounded shadow-lg flex justify-between items-center mb-2">
                <p style={{ fontFamily: "var(--ff-body)" }} className="text-sm">{successMsg}</p>
                <button onClick={() => setSuccessMsg(null)} className="text-black/70 hover:text-black">&times;</button>
              </div>
            )}
          </div>
        )}

        {activeTab === "manage" && (
          <div className="max-w-[1440px] mx-auto">

            <div className="wrk-header flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div>
                <h1 style={{ fontFamily: "var(--ff-head)" }} className="text-4xl lg:text-5xl mb-8">Studio Overview</h1>
                <div className="flex flex-wrap gap-12">
                  <div>
                    <p className="ci-label">Total Works</p>
                    <p style={{ fontFamily: "var(--ff-head)" }} className="text-4xl mt-1">{initialWorks.length}</p>
                  </div>
                  <div>
                    <p className="ci-label">Total Clients</p>
                    <p style={{ fontFamily: "var(--ff-head)" }} className="text-4xl mt-1">{clientTypes.length - 1}</p>
                  </div>
                  <div>
                    <p className="ci-label">System Status</p>
                    <p style={{ fontFamily: "var(--ff-head)" }} className="text-3xl mt-1 flex items-center gap-3">
                      <span className="flex h-2 w-2 relative mb-1">
                        <span className="animate-ping absolute inline-flex h-full w-full bg-black opacity-40"></span>
                        <span className="relative inline-flex h-2 w-2 bg-black"></span>
                      </span>
                      Active
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-end gap-6 mb-12">
              <div className="w-full md:w-96 ci-group mb-0">
                <label className="ci-label">Search</label>
                <input
                  type="text"
                  placeholder="Search works or clients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ fontFamily: "var(--ff-body)" }}
                  className="w-full py-3 bg-transparent border-b border-black/20 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors"
                />
              </div>

              <div className="w-full md:w-64 ci-group mb-0">
                <label className="ci-label">Filter Client</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  style={{ fontFamily: "var(--ff-body)" }}
                  className="w-full py-3 bg-transparent border-b border-black/20 text-black focus:outline-none focus:border-black transition-colors appearance-none cursor-pointer rounded-none"
                >
                  {clientTypes.map(type => (
                    <option key={type} value={type} className="bg-white text-black">{type}</option>
                  ))}
                </select>
              </div>

              <div className="w-full md:w-64 ci-group mb-0">
                <label className="ci-label">Sort By</label>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as any)}
                  style={{ fontFamily: "var(--ff-body)" }}
                  className="w-full py-3 bg-transparent border-b border-black/20 text-black focus:outline-none focus:border-black transition-colors appearance-none cursor-pointer rounded-none"
                >
                  <option value="newest" className="bg-white text-black">Newest First</option>
                  <option value="title-asc" className="bg-white text-black">Title (A-Z)</option>
                  <option value="title-desc" className="bg-white text-black">Title (Z-A)</option>
                </select>
              </div>
            </div>

            <div className="wrk-grid">
              {filteredAndSortedWorks.map((work) => (
                <div key={work.id} className="wrk-item group">
                  <div className="wrk-visual bg-[#f4f4f4]">
                    {work.thumbnailUrl || work.bannerUrl ? (
                      <img src={(work.thumbnailUrl || work.bannerUrl) as string} alt={work.title} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-black/20 uppercase tracking-widest text-xs font-bold">No Cover</div>
                    )}
                    <div className="wrk-overlay">
                      <span className="wrk-title">{work.title}</span>
                    </div>
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button onClick={() => handleEdit(work)} className="ci-pill hover:bg-black hover:text-white transition-colors cursor-pointer">Edit</button>
                      <button onClick={() => handleDelete(work.id)} className="ci-pill bg-black hover:bg-red-600 border-black/20 transition-colors cursor-pointer">Delete</button>
                    </div>
                  </div>
                  <div className="pt-5">
                    <h3 style={{ fontFamily: "var(--ff-label)" }} className="text-xl uppercase tracking-wider mb-1">{work.title}</h3>
                    <p style={{ fontFamily: "var(--ff-body)", color: "var(--pp-muted)" }} className="text-sm">{work.clientName} &middot; {work.clientType}</p>
                  </div>
                </div>
              ))}

              {filteredAndSortedWorks.length === 0 && (
                <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
                  <p style={{ fontFamily: "var(--ff-body)", color: "var(--pp-muted)" }} className="text-sm uppercase tracking-widest">No works match your current filters.</p>
                  <button
                    onClick={() => {setSearchQuery(''); setFilterType('All');}}
                    style={{ fontFamily: "var(--ff-label)" }}
                    className="mt-4 text-[10px] uppercase tracking-widest text-black border-b border-black hover:text-[#c5151b] hover:border-[#c5151b] pb-1 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "form" && (
          <WorkForm
            editingWork={editingWork}
            form={form}
            slugTouched={slugTouched}
            isDirty={isDirty}
            isSubmitting={isSubmitting}
            loadingState={loadingState}
            completeSections={completeSections}
            projectInfoChecks={projectInfoChecks}
            websitePreviewChecks={websitePreviewChecks}
            productChecks={productChecks}
            brandingChecks={brandingChecks}
            licenseChecks={licenseChecks}
            thumbnailFile={thumbnailFile}
            bannerFile={bannerFile}
            galleryItems={galleryItems}
            brandLogoFile={brandLogoFile}
            clientPhotoFile={clientPhotoFile}
            websitePreviewFile={websitePreviewFile}
            productVideoFile={productVideoFile}
            brandingItems={brandingItems}
            draggingTarget={draggingTarget}
            setThumbnailFile={setThumbnailFile}
            setBannerFile={setBannerFile}
            setBrandLogoFile={setBrandLogoFile}
            setClientPhotoFile={setClientPhotoFile}
            setWebsitePreviewFile={setWebsitePreviewFile}
            setProductVideoFile={setProductVideoFile}
            updateField={updateField}
            handleTitleChange={handleTitleChange}
            handleSlugChange={handleSlugChange}
            normalizeFieldOnBlur={normalizeFieldOnBlur}
            handleDragOver={handleDragOver}
            handleDragLeave={handleDragLeave}
            handleDrop={handleDrop}
            handleGallerySelect={handleGallerySelect}
            handleBrandingSelect={handleBrandingSelect}
            toggleGalleryRemoved={toggleMediaRemoved(setGalleryItems)}
            toggleBrandingRemoved={toggleMediaRemoved(setBrandingItems)}
            moveGalleryItem={moveMediaItem(setGalleryItems)}
            moveBrandingItem={moveMediaItem(setBrandingItems)}
            clearedFields={clearedFields}
            toggleClearedField={toggleClearedField}
            handleSubmit={handleSubmit}
            handleCancel={handleCancel}
          />
        )}

      </main>
    </div>
  );
}
