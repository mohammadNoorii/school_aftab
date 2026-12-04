"use client";

import React, { useState } from "react";
import { ZoomIn, Info } from "lucide-react";
import { FACILITIES, FacilityItem } from "@/data/schoolData";
import { Card, StatusBadge } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Interactive";

export function FacilitiesShowcase() {
  const [selected, setSelected] = useState<FacilityItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FACILITIES.map((item) => (
          <Card key={item.id} as="article" className="overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => setSelected(item)}
              aria-label={`بزرگ‌نمایی تصویر ${item.title}`}
              className="group relative aspect-[16/10] w-full bg-surface-subtle overflow-hidden text-start focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-blue"
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                width={800}
                height={500}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
              />
              <span className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-navy/85 text-white text-xs font-semibold shadow-soft">
                <ZoomIn className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
                <span>بزرگ‌نمایی</span>
              </span>
            </button>

            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1F75AD]">{item.category}</span>
                  <StatusBadge tone="demo">نمونه معرفی</StatusBadge>
                </div>
                <h2 className="text-xl font-bold text-navy">{item.title}</h2>
                <p className="text-sm text-ink leading-relaxed">{item.description}</p>
              </div>

              <div className="space-y-2">
                <div className="p-3.5 rounded-xl bg-brand-blue-soft/60 border border-brand-blue/25 flex items-start gap-2.5 text-xs sm:text-sm text-navy">
                  <Info className="w-4 h-4 text-[#1F75AD] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item.parentTip}</span>
                </div>
                <p className="text-[11px] text-[#4F6374]">{item.statusNote}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-line bg-surface-bg">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                width={800}
                height={500}
                className="w-full h-auto block"
              />
            </div>
            <p className="text-sm text-ink leading-relaxed">{selected.description}</p>
            <p className="text-xs text-[#4F6374]">{selected.statusNote}</p>
          </div>
        )}
      </Modal>
    </>
  );
}
