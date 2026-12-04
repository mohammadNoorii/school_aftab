"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  List,
  Grid,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Clock,
  LocateFixed,
} from "lucide-react";
import { EventCategory, SCHOOL_EVENTS, SchoolEvent } from "@/data/schoolData";
import {
  PERSIAN_MONTHS,
  PERSIAN_WEEKDAYS_SHORT,
  getJalaliFirstWeekday,
  getJalaliMonthLength,
  toJalali,
  toPersianDigits,
} from "@/lib/jalali";
import { Alert, Button, Card, EmptyState, StatusBadge } from "@/components/ui/Primitives";
import { Modal, Tabs } from "@/components/ui/Interactive";

const CATEGORIES: ("همه" | EventCategory)[] = [
  "همه",
  "آموزشی",
  "فرهنگی و تربیتی",
  "ثبت‌نام و اداری",
  "ورزشی و اردو",
];

export function JalaliCalendarView() {
  const todayJalali = useMemo(() => toJalali(new Date()), []);
  // پیش‌فرض نمایش ماه آذر ۱۴۰۵ برای رویت فوری رویدادهای نمونه + امکان پرش به امروز
  const [year, setYear] = useState(1405);
  const [month, setMonth] = useState(9);
  const [viewMode, setViewMode] = useState<"month" | "list">("list");
  const [category, setCategory] = useState<"همه" | EventCategory>("همه");
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);

  useEffect(() => {
    // در موبایل پیش‌فرض حالت فهرستی و در تبلت/دسکتاپ ماهانه
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setViewMode("month");
    }
  }, []);

  const filteredEvents = useMemo(() => {
    return SCHOOL_EVENTS.filter((ev) => {
      const catMatch = category === "همه" || ev.category === category;
      const monthMatch = ev.jalaliYear === year && ev.jalaliMonth === month;
      return catMatch && monthMatch;
    });
  }, [category, year, month]);

  const daysInMonth = getJalaliMonthLength(year, month);
  const firstWeekday = getJalaliFirstWeekday(year, month);
  const gridCells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const prevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setYear(todayJalali.jy);
    setMonth(todayJalali.jm);
  };

  const tabs = CATEGORIES.map((c) => ({
    id: c,
    label: c,
  }));

  return (
    <div className="space-y-6">
      <Alert tone="info" title="تقویم نمونه و نیاز به منبع داده رسمی">
        رویدادهای زیر برای نمایش ساختار تقویم شمسی مدرسه درج شده‌اند. تقویم واقعی مدرسه پس از اتصال به منبع داده رسمی مدیریت به‌روزرسانی می‌شود.
      </Alert>

      {/* Toolbar */}
      <Card className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Month Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="ماه قبل"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-line-strong bg-white hover:bg-brand-blue-soft text-navy inline-flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <h2 className="text-lg sm:text-xl font-bold text-navy min-w-[140px] text-center">
              {PERSIAN_MONTHS[month - 1]} {toPersianDigits(year)}
            </h2>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="ماه بعد"
              className="min-h-[44px] min-w-[44px] rounded-xl border border-line-strong bg-white hover:bg-brand-blue-soft text-navy inline-flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <Button type="button" variant="secondary" size="sm" onClick={goToday}>
              <LocateFixed className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
              <span>رفتن به امروز ({toPersianDigits(todayJalali.jd)} {PERSIAN_MONTHS[todayJalali.jm - 1]})</span>
            </Button>
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant={viewMode === "list" ? "navy" : "secondary"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" aria-hidden="true" />
              <span>نمای فهرستی</span>
            </Button>
            <Button
              type="button"
              variant={viewMode === "month" ? "navy" : "secondary"}
              size="sm"
              onClick={() => setViewMode("month")}
            >
              <Grid className="w-4 h-4" aria-hidden="true" />
              <span>نمای ماهانه</span>
            </Button>
          </div>
        </div>

        <Tabs
          tabs={tabs}
          activeTab={category}
          onChange={(id) => setCategory(id as "همه" | EventCategory)}
          ariaLabel="فیلتر دسته رویدادها"
        />
      </Card>

      {/* Month View */}
      {viewMode === "month" && (
        <Card className="p-4 sm:p-6 overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-navy">
              {PERSIAN_WEEKDAYS_SHORT.map((dayName) => (
                <div key={dayName} className="py-2 rounded-lg bg-surface-bg">
                  {dayName}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {gridCells.map((day, idx) => {
                if (!day) {
                  return <div key={`blank-${idx}`} className="min-h-[96px] rounded-xl bg-surface-bg/40" />;
                }

                const dayEvents = filteredEvents.filter((ev) => ev.jalaliDay === day);
                const isToday =
                  year === todayJalali.jy && month === todayJalali.jm && day === todayJalali.jd;
                const isFriday = idx % 7 === 6;

                return (
                  <div
                    key={day}
                    className={`min-h-[96px] p-2 rounded-xl border flex flex-col gap-1.5 ${
                      isToday
                        ? "border-brand-blue bg-brand-blue-soft/45"
                        : isFriday
                        ? "border-line bg-[#FEF2F2]/40"
                        : "border-line bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold ${
                          isToday ? "text-[#1F75AD]" : isFriday ? "text-[#991B1B]" : "text-navy"
                        }`}
                      >
                        {toPersianDigits(day)}
                      </span>
                      {isToday && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-navy text-white">
                          امروز
                        </span>
                      )}
                    </div>

                    {dayEvents.map((ev) => (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSelectedEvent(ev)}
                        className="w-full text-start px-2 py-1.5 rounded-lg bg-brand-yellow-soft hover:bg-brand-yellow text-navy text-[11px] font-semibold leading-snug border border-brand-yellow/50 transition-colors"
                      >
                        {ev.title}
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* List View / Events Below Month */}
      <section aria-label="فهرست رویدادهای ماه" className="space-y-4">
        <h3 className="text-lg font-bold text-navy">
          رویدادهای {PERSIAN_MONTHS[month - 1]} {toPersianDigits(year)}
        </h3>

        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEvents.map((ev) => (
              <Card key={ev.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge tone="info">{ev.category}</StatusBadge>
                    <StatusBadge tone="demo">رویداد نمونه</StatusBadge>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-navy">{ev.title}</h4>
                  <p className="text-sm text-[#4F6374] leading-relaxed">{ev.description}</p>

                  <div className="flex flex-wrap gap-4 text-xs text-ink pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
                      <span>{ev.jalaliDateLabel}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
                      <span>{ev.timeRange}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
                      <span>{ev.location}</span>
                    </span>
                  </div>
                </div>

                <div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedEvent(ev)}
                  >
                    مشاهده جزئیات رویداد
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<CalendarDays className="w-7 h-7" />}
            title="رویدادی برای این ماه یا فیلتر ثبت نشده است"
            description="برای دیدن رویدادهای نمونه ثبت‌شده، ماه آذر یا دی ۱۴۰۵ را انتخاب کنید یا فیلتر دسته‌بندی را روی «همه» بگذارید."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setYear(1405);
                  setMonth(9);
                  setCategory("همه");
                }}
              >
                بازگشت به آذر ۱۴۰۵ (رویدادهای نمونه)
              </Button>
            }
          />
        )}
      </section>

      {/* Accessible Event Detail Modal */}
      <Modal
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title ?? "جزئیات رویداد"}
      >
        {selectedEvent && (
          <div className="space-y-4 text-sm">
            <div className="flex flex-wrap gap-2">
              <StatusBadge tone="info">{selectedEvent.category}</StatusBadge>
              <StatusBadge tone="demo">اطلاعات نمونه</StatusBadge>
            </div>
            <p className="text-ink leading-relaxed">{selectedEvent.description}</p>
            <div className="bg-surface-bg border border-line rounded-xl p-4 space-y-2 text-xs sm:text-sm">
              <p>
                <strong>تاریخ شمسی:</strong> {selectedEvent.jalaliDateLabel}
              </p>
              <p>
                <strong>ساعت برگزاری:</strong> {selectedEvent.timeRange}
              </p>
              <p>
                <strong>محل برگزاری:</strong> {selectedEvent.location}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
