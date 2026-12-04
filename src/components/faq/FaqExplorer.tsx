"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, HelpCircle, ArrowLeft } from "lucide-react";
import { FAQ_ITEMS, FaqCategory } from "@/data/schoolData";
import { Accordion, Tabs } from "@/components/ui/Interactive";
import { Button, EmptyState } from "@/components/ui/Primitives";

const FAQ_CATEGORIES: ("همه" | FaqCategory)[] = [
  "همه",
  "ثبت‌نام",
  "برنامه آموزشی",
  "ارتباط با مدرسه",
  "شهریه",
  "خدمات والدین",
];

export function FaqExplorer() {
  const [category, setCategory] = useState<"همه" | FaqCategory>("همه");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim();
    return FAQ_ITEMS.filter((item) => {
      const catMatch = category === "همه" || item.category === category;
      const textMatch =
        !q ||
        item.question.includes(q) ||
        item.answer.includes(q) ||
        item.category.includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  const tabs = FAQ_CATEGORIES.map((c) => ({
    id: c,
    label: c,
    count:
      c === "همه"
        ? FAQ_ITEMS.length
        : FAQ_ITEMS.filter((i) => i.category === c).length,
  }));

  return (
    <div className="space-y-6">
      <div className="bg-white border border-line rounded-2xl p-4 sm:p-5 shadow-soft space-y-4">
        <div className="relative">
          <label htmlFor="faq-search" className="sr-only">
            جست‌وجو در پرسش‌های پرتکرار
          </label>
          <Search
            className="w-5 h-5 text-[#4F6374] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جست‌وجوی موضوع (مثلاً مدارک، شهریه، پیگیری...)"
            className="w-full min-h-[46px] ps-11 pe-4 rounded-xl border border-line-strong bg-surface-bg text-sm sm:text-base text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
          />
        </div>

        <Tabs
          tabs={tabs}
          activeTab={category}
          onChange={(id) => setCategory(id as "همه" | FaqCategory)}
          ariaLabel="دسته‌بندی پرسش‌های پرتکرار"
        />
      </div>

      {filtered.length > 0 ? (
        <Accordion
          items={filtered.map((item) => ({
            id: item.id,
            title: item.question,
            badge: item.isPlaceholder ? "نیازمند تایید مدرسه" : item.category,
            content: (
              <div className="space-y-3">
                <p>{item.answer}</p>
                <Link
                  href={item.relatedRoute}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F75AD] hover:underline min-h-[36px]"
                >
                  <span>{item.relatedLabel}</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ),
          }))}
        />
      ) : (
        <EmptyState
          icon={<HelpCircle className="w-7 h-7" />}
          title="پرسشی مطابق جست‌وجوی شما پیدا نشد"
          description="عبارت دیگری را امتحان کنید یا فیلتر دسته‌بندی را روی «همه» بگذارید."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery("");
                setCategory("همه");
              }}
            >
              نمایش همه پرسش‌ها
            </Button>
          }
        />
      )}
    </div>
  );
}
