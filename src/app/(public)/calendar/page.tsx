import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { JalaliCalendarView } from "@/components/calendar/JalaliCalendarView";

export const metadata: Metadata = {
  title: "تقویم آموزشی و رویدادها",
  description:
    "مشاهده تقویم شمسی ماهانه و فهرستی رویدادهای آموزشی، فرهنگی و ثبت‌نام دبستان غیردولتی پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/calendar" },
};

export default function CalendarPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="تقویم آموزشی و رویدادهای مدرسه"
        description="مرور زمان‌بندی رویدادهای آموزشی، نشست‌های اولیا و برنامه‌های مناسبتی مدرسه در تقویم شمسی."
        breadcrumbs={[{ label: "تقویم آموزشی" }]}
        badge="تاریخ شمسی • نمای موبایل فهرستی پیش‌فرض"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <JalaliCalendarView />
      </div>
    </div>
  );
}
