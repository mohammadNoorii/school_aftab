"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ShieldCheck } from "lucide-react";
import { GALLERY_ITEMS, GalleryCategory } from "@/data/schoolData";
import { Tabs } from "@/components/ui/Interactive";
import { Card, StatusBadge } from "@/components/ui/Primitives";
import { toPersianDigits } from "@/lib/jalali";

const CATEGORIES: ("همه" | GalleryCategory)[] = [
  "همه",
  "فضای مدرسه",
  "کلاس‌ها",
  "فعالیت‌ها",
  "مناسبت‌ها و رویدادها",
];

export function GalleryLightboxGrid() {
  const [category, setCategory] = useState<"همه" | GalleryCategory>("همه");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const filtered =
    category === "همه"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const activeItem = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length));
      } else if (e.key === "ArrowRight") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  const tabs = CATEGORIES.map((c) => ({
    id: c,
    label: c,
    count:
      c === "همه"
        ? GALLERY_ITEMS.length
        : GALLERY_ITEMS.filter((i) => i.category === c).length,
  }));

  return (
    <div className="space-y-6">
      <Tabs
        tabs={tabs}
        activeTab={category}
        onChange={(id) => {
          setCategory(id as "همه" | GalleryCategory);
          setActiveIndex(null);
        }}
        ariaLabel="دسته‌بندی گالری تصاویر"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item, idx) => (
          <Card key={item.id} className="overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`نمایش بزرگ ${item.title}`}
              className="group relative aspect-[16/10] w-full bg-surface-subtle overflow-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-blue"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
              />
              <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy/85 text-white text-xs font-semibold">
                <ZoomIn className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
                <span>نمای بزرگ</span>
              </span>
            </button>
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <StatusBadge tone="info" className="mb-2">
                  {item.category}
                </StatusBadge>
                <h2 className="text-base font-bold text-navy">{item.title}</h2>
                <p className="text-xs sm:text-sm text-[#4F6374] mt-1 leading-relaxed">
                  {item.caption}
                </p>
              </div>
              <p className="text-[11px] text-[#4F6374] flex items-center gap-1.5 pt-2 border-t border-line">
                <ShieldCheck className="w-3.5 h-3.5 text-[#14532D] shrink-0" aria-hidden="true" />
                <span>{item.consentNote}</span>
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Accessible Keyboard-Navigable Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`نمای بزرگ تصویر: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-navy-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-elevated border border-line">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-surface-bg border-b border-line">
              <div className="min-w-0">
                <h3 className="text-base font-bold text-navy truncate">{activeItem.title}</h3>
                <p className="text-xs text-[#4F6374]">
                  تصویر {toPersianDigits(activeIndex + 1)} از {toPersianDigits(filtered.length)}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="بستن گالری"
                className="min-h-[44px] min-w-[44px] rounded-xl text-navy hover:bg-brand-blue-soft inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-surface-subtle p-3 sm:p-5 flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[60vh] w-auto rounded-xl object-contain"
              />
            </div>

            <div className="p-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-line">
              <p className="text-sm text-ink">{activeItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="تصویر قبلی"
                  className="min-h-[44px] px-4 rounded-xl border border-line-strong bg-white hover:bg-brand-blue-soft text-navy text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>قبلی</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                  aria-label="تصویر بعدی"
                  className="min-h-[44px] px-4 rounded-xl border border-line-strong bg-white hover:bg-brand-blue-soft text-navy text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <span>بعدی</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
