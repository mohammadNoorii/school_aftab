import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { NewsExplorer } from "@/components/news/NewsExplorer";

export const metadata: Metadata = {
  title: "اخبار و اطلاعیه‌ها",
  description:
    "آخرین اطلاعیه‌ها، رویدادها، اخبار آموزشی و فعالیت‌های دانش‌آموزی دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="اخبار و اطلاعیه‌های مدرسه"
        description="تازه‌ترین اطلاعیه‌ها، گزارش رویدادها، برنامه‌های آموزشی و فعالیت‌های دبستان آفتاب. مطالب فعلی نمونه ساختاری برای پیش‌نمایش هستند."
        breadcrumbs={[{ label: "اخبار و اطلاعیه‌ها" }]}
        badge="داده‌های خبری نمونه"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <NewsExplorer />
      </div>
    </div>
  );
}
