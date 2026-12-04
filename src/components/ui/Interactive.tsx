"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { toPersianDigits } from "@/lib/jalali";

export function Tabs({
  tabs,
  activeTab,
  onChange,
  ariaLabel,
}: {
  tabs: { id: string; label: string; count?: number }[];
  activeTab: string;
  onChange: (id: string) => void;
  ariaLabel: string;
}) {
  return (
    <div role="tablist" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const selected = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
              selected
                ? "bg-navy text-white border-navy shadow-soft"
                : "bg-white text-navy border-line-strong hover:bg-brand-blue-soft"
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span
                className={`ms-2 inline-block px-2 py-0.5 rounded-full text-xs ${
                  selected ? "bg-white/20 text-white" : "bg-surface-subtle text-[#4F6374]"
                }`}
              >
                {toPersianDigits(tab.count)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Accordion({
  items,
}: {
  items: { id: string; title: string; badge?: string; content: React.ReactNode }[];
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `acc-panel-${item.id}`;
        const buttonId = `acc-btn-${item.id}`;
        return (
          <div key={item.id} className="bg-white border border-line rounded-2xl overflow-hidden shadow-soft">
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full min-h-[54px] flex items-center justify-between gap-4 px-5 py-4 text-start font-semibold text-navy hover:bg-surface-bg transition-colors"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <span>{item.title}</span>
                  {item.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs bg-brand-yellow-soft text-[#78350F] border border-brand-yellow/40">
                      {item.badge}
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#1F75AD] transition-transform duration-150 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 pt-1 text-sm sm:text-base text-ink leading-relaxed border-t border-line/70"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="صفحه‌بندی" className="flex items-center justify-center gap-2 mt-8">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="صفحه قبلی"
        className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-line-strong bg-white text-navy hover:bg-brand-blue-soft disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {pages.map((p) => {
        const active = p === currentPage;
        return (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            aria-current={active ? "page" : undefined}
            className={`min-h-[44px] min-w-[44px] px-3 rounded-xl font-semibold text-sm border transition-colors ${
              active
                ? "bg-navy text-white border-navy"
                : "bg-white text-navy border-line-strong hover:bg-brand-blue-soft"
            }`}
          >
            {toPersianDigits(p)}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="صفحه بعدی"
        className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-line-strong bg-white text-navy hover:bg-brand-blue-soft disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
    </nav>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  maxWidthClass = "max-w-2xl",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevActive = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      prevActive?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`w-full ${maxWidthClass} bg-white rounded-2xl shadow-elevated border border-line overflow-hidden max-h-[90vh] flex flex-col`}>
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-line bg-surface-bg">
          <h2 className="text-base sm:text-lg font-bold text-navy truncate">{title}</h2>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="min-h-[44px] min-w-[44px] rounded-xl text-navy hover:bg-brand-blue-soft inline-flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export function Toast({ message, onClose }: { message: string | null; onClose: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 4200);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 start-5 z-50 max-w-sm bg-navy text-white px-4 py-3 rounded-xl shadow-elevated border border-brand-blue/40 flex items-center gap-3 text-sm"
    >
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="بستن اعلان"
        className="min-h-[36px] min-w-[36px] rounded-lg hover:bg-white/15 inline-flex items-center justify-center"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
