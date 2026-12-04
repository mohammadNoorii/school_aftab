import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  CalendarDays,
  Wallet,
  MessageCircle,
  ClipboardCheck,
  GraduationCap,
  ArrowLeft,
} from "lucide-react";
import { Alert, Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { MOCK_PARENT_STUDENT, NEWS_ARTICLES, SCHOOL_EVENTS } from "@/data/schoolData";
import { toPersianDigits } from "@/lib/jalali";

export const metadata: Metadata = {
  title: "داشبورد والدین (نمایشی)",
  description:
    "نمای کلی پروفایل نمایشی دانش‌آموز، اطلاعیه‌ها، رویدادهای پیش‌رو، وضعیت شهریه و ارتباط با معلم در پنل والدین دبستان آفتاب.",
  alternates: { canonical: "/parents/dashboard" },
};

export default function ParentDashboardPage() {
  const recentAnnouncements = NEWS_ARTICLES.slice(0, 2);
  const upcomingEvents = SCHOOL_EVENTS.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header & Student Summary */}
      <Card className="p-6 bg-gradient-to-l from-white to-[#EDF6FD]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-navy text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-7 h-7 text-brand-yellow" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-navy">داشبورد والدین</h1>
                <StatusBadge tone="demo">داده آزمایشی (Demo)</StatusBadge>
              </div>
              <p className="text-sm text-[#4F6374]">
                {MOCK_PARENT_STUDENT.studentAlias} • {MOCK_PARENT_STUDENT.gradeLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <LinkButton href="/parents/tuition" variant="primary" size="sm">
              وضعیت شهریه
            </LinkButton>
            <LinkButton href="/parents/teacher-messages" variant="secondary" size="sm">
              پیام به معلم
            </LinkButton>
          </div>
        </div>
      </Card>

      <Alert tone="info" title="محیط نمایشی بدون داده واقعی کودک">
        تمامی نام‌ها، اعداد و اعلان‌های این پنل صرفاً برای پیش‌نمایش رابط کاربری ایجاد شده‌اند و هیچ اطلاعات واقعی از دانش‌آموزان نمایش داده نمی‌شود.
      </Alert>

      {/* Shortcut Cards */}
      <section aria-label="کارت‌های میانبر پنل والدین" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <Link
          href="/calendar"
          className="bg-white border border-line rounded-2xl p-4 shadow-soft hover:border-brand-blue transition-colors"
        >
          <CalendarDays className="w-6 h-6 text-[#1F75AD] mb-2.5" aria-hidden="true" />
          <p className="text-sm font-bold text-navy">تقویم مدرسه</p>
          <p className="text-xs text-[#4F6374] mt-1">
            {toPersianDigits(MOCK_PARENT_STUDENT.upcomingEventsCount)} رویداد پیش‌رو (نمونه)
          </p>
        </Link>

        <Link
          href="/news"
          className="bg-white border border-line rounded-2xl p-4 shadow-soft hover:border-brand-blue transition-colors"
        >
          <Bell className="w-6 h-6 text-[#B45309] mb-2.5" aria-hidden="true" />
          <p className="text-sm font-bold text-navy">اطلاعیه‌ها</p>
          <p className="text-xs text-[#4F6374] mt-1">
            {toPersianDigits(MOCK_PARENT_STUDENT.unreadNotifications)} اطلاعیه نمونه
          </p>
        </Link>

        <Link
          href="/parents/tuition"
          className="bg-white border border-line rounded-2xl p-4 shadow-soft hover:border-brand-blue transition-colors"
        >
          <Wallet className="w-6 h-6 text-[#14532D] mb-2.5" aria-hidden="true" />
          <p className="text-sm font-bold text-navy">شهریه و پرداخت</p>
          <p className="text-xs text-[#4F6374] mt-1">مشاهده اقساط نمایشی</p>
        </Link>

        <Link
          href="/parents/teacher-messages"
          className="bg-white border border-line rounded-2xl p-4 shadow-soft hover:border-brand-blue transition-colors"
        >
          <MessageCircle className="w-6 h-6 text-[#1F75AD] mb-2.5" aria-hidden="true" />
          <p className="text-sm font-bold text-navy">ارتباط با معلم</p>
          <p className="text-xs text-[#4F6374] mt-1">۱ پیام خوانده‌نشده (نمونه)</p>
        </Link>

        <Card className="p-4 bg-surface-bg/70">
          <ClipboardCheck className="w-6 h-6 text-navy mb-2.5" aria-hidden="true" />
          <p className="text-sm font-bold text-navy">حضور و غیاب</p>
          <p className="text-xs text-[#4F6374] mt-1">{MOCK_PARENT_STUDENT.attendanceNote}</p>
        </Card>
      </section>

      {/* Main Content Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Notifications */}
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy">اعلان‌های اخیر (نمونه)</h2>
            <Link href="/news" className="text-xs font-semibold text-[#1F75AD] hover:underline inline-flex items-center gap-1">
              <span>همه اخبار</span>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentAnnouncements.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="block p-3.5 rounded-xl bg-surface-bg border border-line hover:border-brand-blue transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-[#4F6374] mb-1">
                  <span className="font-semibold text-[#1F75AD]">{item.category}</span>
                  <span>{item.jalaliDate}</span>
                </div>
                <p className="text-sm font-bold text-navy">{item.title}</p>
              </Link>
            ))}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-navy">رویدادهای پیش‌رو (نمونه)</h2>
            <Link href="/calendar" className="text-xs font-semibold text-[#1F75AD] hover:underline inline-flex items-center gap-1">
              <span>تقویم کامل</span>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((ev) => (
              <div key={ev.id} className="p-3.5 rounded-xl bg-surface-bg border border-line space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2 py-0.5 rounded bg-brand-yellow-soft text-[#78350F] font-semibold">
                    {ev.jalaliDateLabel}
                  </span>
                  <span className="text-[#4F6374]">{ev.timeRange}</span>
                </div>
                <p className="text-sm font-bold text-navy">{ev.title}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
