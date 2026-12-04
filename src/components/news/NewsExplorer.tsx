"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, CalendarDays, ArrowLeft, Newspaper } from "lucide-react";
import { NEWS_ARTICLES, NewsCategory } from "@/data/schoolData";
import { Button, Card, EmptyState, StatusBadge } from "@/components/ui/Primitives";
import { Pagination, Tabs } from "@/components/ui/Interactive";

const CATEGORIES: ("همه" | NewsCategory)[] = [
  "همه",
  "اطلاعیه‌ها",
  "رویدادها",
  "اخبار آموزشی",
  "فعالیت‌ها",
];

const MONTHS_FILTER = [
  { value: "all", label: "همه ماه‌ها" },
  { value: "۱۴۰۵/۰۹", label: "آذر ۱۴۰۵" },
  { value: "۱۴۰۵/۰۸", label: "آبان ۱۴۰۵" },
];

const PAGE_SIZE = 4;

export function NewsExplorer() {
  const [category, setCategory] = useState<"همه" | NewsCategory>("همه");
  const [monthFilter, setMonthFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim();
    return NEWS_ARTICLES.filter((article) => {
      const catOk = category === "همه" || article.category === category;
      const monthOk = monthFilter === "all" || article.jalaliYearMonth === monthFilter;
      const qOk =
        !q ||
        article.title.includes(q) ||
        article.summary.includes(q) ||
        article.category.includes(q);
      return catOk && monthOk && qOk;
    });
  }, [category, monthFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const tabs = CATEGORIES.map((c) => ({
    id: c,
    label: c,
    count: c === "همه" ? NEWS_ARTICLES.length : NEWS_ARTICLES.filter((a) => a.category === c).length,
  }));

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="bg-white border border-line rounded-2xl p-4 sm:p-5 shadow-soft space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <label htmlFor="news-search" className="sr-only">
              جست‌وجو در اخبار و اطلاعیه‌ها
            </label>
            <Search
              className="w-5 h-5 text-[#4F6374] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="news-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="جست‌وجو در عنوان یا خلاصه خبر..."
              className="w-full min-h-[46px] ps-11 pe-4 rounded-xl border border-line-strong bg-surface-bg text-sm sm:text-base text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="news-month-filter" className="sr-only">
              فیلتر بر اساس ماه شمسی
            </label>
            <select
              id="news-month-filter"
              value={monthFilter}
              onChange={(e) => {
                setMonthFilter(e.target.value);
                setPage(1);
              }}
              className="w-full min-h-[46px] px-3.5 rounded-xl border border-line-strong bg-surface-bg text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-blue"
            >
              {MONTHS_FILTER.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Tabs
          tabs={tabs}
          activeTab={category}
          onChange={(id) => {
            setCategory(id as "همه" | NewsCategory);
            setPage(1);
          }}
          ariaLabel="دسته‌بندی اخبار و اطلاعیه‌ها"
        />
      </div>

      {/* Results */}
      {paginated.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paginated.map((article) => (
              <Card
                key={article.slug}
                as="article"
                className="overflow-hidden flex flex-col hover:border-brand-blue transition-colors"
              >
                <Link
                  href={`/news/${article.slug}`}
                  className="aspect-[16/10] bg-surface-subtle overflow-hidden block"
                >
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                  />
                </Link>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge tone="info">{article.category}</StatusBadge>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#4F6374]">
                        <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{article.jalaliDate}</span>
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-navy leading-snug">
                      <Link href={`/news/${article.slug}`} className="hover:text-[#1F75AD]">
                        {article.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-[#4F6374] leading-relaxed">{article.summary}</p>
                  </div>

                  <Link
                    href={`/news/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F75AD] hover:underline min-h-[40px]"
                  >
                    <span>مطالعه مشروح خبر</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      ) : (
        <EmptyState
          icon={<Newspaper className="w-7 h-7" />}
          title="خبری مطابق فیلترهای انتخاب‌شده پیدا نشد"
          description="واژه جست‌وجو یا فیلتر ماه و دسته‌بندی را تغییر دهید تا خبرهای نمونه نمایش داده شوند."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery("");
                setCategory("همه");
                setMonthFilter("all");
                setPage(1);
              }}
            >
              نمایش همه اخبار
            </Button>
          }
        />
      )}
    </div>
  );
}
