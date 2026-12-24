"use client";

import { RiArrowLeftLine, RiArrowRightLine, RiCloseLine, RiImageAddLine } from "@remixicon/react";
import { useObjectUrl } from "./ImageUploadField";
import { labelClass } from "./SectionCard";
import { formatFileSize } from "./formUtils";
import type { MediaItem } from "./types";

function MediaThumb({ item, isFirst, isLast, onToggleRemove, onMove }: {
  item: MediaItem; isFirst: boolean; isLast: boolean;
  onToggleRemove: () => void; onMove: (direction: -1 | 1) => void;
}) {
  const objectUrl = useObjectUrl(item.file || null);
  const src = objectUrl || item.url || null;
  return (
    <div className={`overflow-hidden rounded-md border bg-white ${item.removed ? "border-red-300" : "border-black/15"}`}>
      <div className="relative">
        {src ? (
          <img src={src} alt={item.name} className={`h-24 w-full object-cover ${item.removed ? "opacity-30 grayscale" : ""}`} />
        ) : (
          <div className="flex h-24 w-full items-center justify-center bg-black/5">
            <RiImageAddLine className="h-5 w-5 text-black/30" />
          </div>
        )}
        {item.removed ? (
          <button type="button" onClick={onToggleRemove} className="absolute inset-0 flex items-center justify-center bg-black/45 text-xs font-bold uppercase tracking-wide text-white">
            Restore
          </button>
        ) : (
          <button type="button" onClick={onToggleRemove} aria-label={`Remove ${item.name}`} title="Remove"
            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-red-600">
            <RiCloseLine className="h-4 w-4" />
          </button>
        )}
      </div>
      <p className="truncate px-2 pt-1.5 text-[11px] text-black/60" title={item.name}>
        {item.name}{item.file ? ` · ${formatFileSize(item.file.size)}` : item.removed ? " · will be removed on save" : ""}
      </p>
      <div className="flex items-center justify-between px-1.5 pb-1.5">
        <button type="button" disabled={isFirst || item.removed} onClick={() => onMove(-1)} aria-label={`Move ${item.name} left`} title="Move left"
          className="flex h-6 w-6 items-center justify-center rounded text-black/60 transition hover:bg-black/5 disabled:opacity-25">
          <RiArrowLeftLine className="h-4 w-4" />
        </button>
        <button type="button" disabled={isLast || item.removed} onClick={() => onMove(1)} aria-label={`Move ${item.name} right`} title="Move right"
          className="flex h-6 w-6 items-center justify-center rounded text-black/60 transition hover:bg-black/5 disabled:opacity-25">
          <RiArrowRightLine className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function GalleryUploadField({ label, dropText, items, isDragging, hint, onDragOver, onDragLeave, onDrop, onSelect, onToggleRemove, onMove }: {
  label: string; dropText: string; items: MediaItem[]; isDragging: boolean; hint?: string;
  onDragOver: (e: React.DragEvent) => void; onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void; onSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onToggleRemove: (key: string) => void; onMove: (key: string, direction: -1 | 1) => void;
}) {
  const activeCount = items.filter((item) => !item.removed).length;
  const removedCount = items.length - activeCount;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span className={labelClass}>{label}</span>
        <span className="text-[11px] text-black/40">
          {activeCount} image{activeCount === 1 ? "" : "s"}{removedCount > 0 ? ` · ${removedCount} to remove on save` : ""}
        </span>
      </div>
      {items.length > 0 ? (
        <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {items.map((item, idx) => (
            <MediaThumb key={item.key} item={item} isFirst={idx === 0} isLast={idx === items.length - 1}
              onToggleRemove={() => onToggleRemove(item.key)} onMove={(direction) => onMove(item.key, direction)} />
          ))}
        </div>
      ) : null}
      <div onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
        className={`relative flex w-full flex-col items-center justify-center rounded-md border border-dashed px-4 py-8 text-center transition-colors ${isDragging ? "border-[#0022FF] bg-[#0022FF]/5" : "border-black/20 bg-white"}`}>
        <input type="file" accept="image/*" multiple onChange={onSelect} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
        <RiImageAddLine className="mb-2 h-6 w-6 text-black/35" />
        <span className="text-sm font-medium text-black/70">{dropText}</span>
        {hint ? <span className="mt-1 text-xs text-black/40">{hint}</span> : null}
      </div>
    </div>
  );
}
