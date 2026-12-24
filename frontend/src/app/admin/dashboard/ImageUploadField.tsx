"use client";

import { useEffect, useMemo } from "react";
import { RiCloseLine, RiImageAddLine, RiUpload2Line } from "@remixicon/react";
import { formatFileSize } from "./formUtils";
import { LabelRow, smallButtonClass } from "./SectionCard";

export function useObjectUrl(file: File | null): string | null {
  const url = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);
  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);
  return url;
}

export function SingleImageField({
  id,
  label,
  required,
  file,
  existingUrl,
  onChange,
  hint,
  previewClassName,
  removedExisting,
  onRemoveExisting,
  onRestoreExisting,
}: {
  id: string;
  label: string;
  required?: boolean;
  file: File | null;
  existingUrl: string | null | undefined;
  onChange: (file: File | null) => void;
  hint?: string;
  previewClassName?: string;
  removedExisting?: boolean;
  onRemoveExisting?: () => void;
  onRestoreExisting?: () => void;
}) {
  const objectUrl = useObjectUrl(file);
  const previewUrl = objectUrl || (removedExisting ? null : existingUrl) || null;
  return (
    <div>
      <LabelRow label={label} required={required} htmlFor={id} />
      <input
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          onChange(e.target.files?.[0] || null);
          e.target.value = "";
        }}
      />
      {previewUrl ? (
        <div className="overflow-hidden rounded-md border border-black/15 bg-white">
          <img
            src={previewUrl}
            alt={label}
            className={previewClassName || "h-40 w-full object-cover"}
          />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/10 px-3 py-2.5">
            <p className="min-w-0 flex-1 truncate text-xs text-black/60">
              {file ? (
                <>
                  <span className="font-medium text-black">{file.name}</span> · {formatFileSize(file.size)}
                </>
              ) : (
                "Current image"
              )}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <label htmlFor={id} className={smallButtonClass}>
                <RiUpload2Line className="h-3.5 w-3.5" />
                Replace
              </label>
              {file ? (
                <button type="button" onClick={() => onChange(null)} className={smallButtonClass}>
                  <RiCloseLine className="h-3.5 w-3.5" />
                  Remove
                </button>
              ) : existingUrl && onRemoveExisting ? (
                <button type="button" onClick={onRemoveExisting} className={smallButtonClass}>
                  <RiCloseLine className="h-3.5 w-3.5" />
                  Remove
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : removedExisting && existingUrl ? (
        <div className="flex h-40 w-full flex-col items-center justify-center gap-3 rounded-md border border-dashed border-red-300 bg-red-50 px-4 text-center">
          <span className="text-sm font-medium text-black/70">Current image will be removed on save.</span>
          {required ? <span className="text-xs font-medium text-red-600">This image is required. Upload a replacement or restore it.</span> : null}
          <div className="flex items-center gap-2">
            <button type="button" onClick={onRestoreExisting} className={smallButtonClass}>Restore</button>
            <label htmlFor={id} className={smallButtonClass}>
              <RiUpload2Line className="h-3.5 w-3.5" />
              Upload replacement
            </label>
          </div>
        </div>
      ) : (
        <label
          htmlFor={id}
          className="flex h-40 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-black/20 bg-white px-4 text-center transition hover:border-[#0022FF]"
        >
          <RiImageAddLine className="h-6 w-6 text-black/35" />
          <span className="text-sm font-medium text-black/70">Click to upload image</span>
          {hint ? <span className="text-xs text-black/40">{hint}</span> : null}
        </label>
      )}
      {previewUrl && hint ? <p className="mt-2 text-xs text-black/40">{hint}</p> : null}
    </div>
  );
}

export function FileThumb({ file, onRemove }: { file: File; onRemove: () => void }) {
  const objectUrl = useObjectUrl(file);
  return (
    <div className="overflow-hidden rounded-md border border-black/15 bg-white">
      <div className="relative">
        {objectUrl ? (
          <img src={objectUrl} alt={file.name} className="h-24 w-full object-cover" />
        ) : (
          <div className="flex h-24 w-full items-center justify-center bg-black/5">
            <RiImageAddLine className="h-5 w-5 text-black/30" />
          </div>
        )}
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${file.name}`}
          className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
        >
          <RiCloseLine className="h-4 w-4" />
        </button>
      </div>
      <p className="truncate px-2 py-1.5 text-[11px] text-black/60" title={file.name}>
        {file.name} · {formatFileSize(file.size)}
      </p>
    </div>
  );
}
