"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import {
  PERSIAN_MONTHS,
  PERSIAN_WEEKDAYS_SHORT,
  getJalaliFirstWeekday,
  getJalaliMonthLength,
  toPersianDigits,
} from "@/lib/jalali";
import { SCHOOL_EVENTS } from "@/data/schoolData";

const WEEK_LABELS = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export function MiniJalaliCalendar() {
  const [year, setYear] = useState(1405);
  const [month, setMonth] = useState(9); // آذر ۱۴۰۵

  const daysInMonth = getJalaliMonthLength(year, month);
  const firstWeekday = getJalaliFirstWeekday(year, month);
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const monthEvents = SCHOOL_EVENTS.filter(
    (ev) => ev.jalaliYear === year && ev.jalaliMonth === month
  );
  const eventDays = new Set(monthEvents.map((ev) => ev.jalaliDay));

  const goPrevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  return (
    <div className="bg-white border border-line rounded-2xl p-5 shadow-soft flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center">
              <CalendarDays className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-base font-bold text-navy">برنامه‌ها و رویدادهای پیش‌رو</h3>
          </div>
          <Link
            href="/calendar"
            className="text-xs font-semibold text-[#1F75AD] hover:underline inline-flex items-center gap-1 min-h-[36px]"
          >
            <span>تقویم کامل</span>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Month Switcher */}
        <div className="flex items-center justify-between bg-surface-bg border border-line rounded-xl px-2 py-1 mb-3">
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="ماه قبل"
            className="min-h-[40px] min-w-[40px] rounded-lg hover:bg-white text-navy inline-flex items-center justify-center"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <span className="text-sm font-bold text-navy">
            {PERSIAN_MONTHS[month - 1]} {toPersianDigits(year)}
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="ماه بعد"
            className="min-h-[40px] min-w-[40px] rounded-lg hover:bg-white text-navy inline-flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#4F6374] mb-1.5">
          {WEEK_LABELS.map((w, idx) => (
            <span key={w} title={PERSIAN_WEEKDAYS_SHORT[idx]}>
              {w}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {cells.map((day, idx) => {
            if (!day) return <span key={`empty-${idx}`} className="h-8" />;
            const hasEvent = eventDays.has(day);
            const isFriday = idx % 7 === 6;
            return (
              <span
                key={day}
                className={`h-8 rounded-lg inline-flex items-center justify-center font-medium ${
                  hasEvent
                    ? "bg-brand-yellow text-navy font-bold shadow-sm"
                    : isFriday
                    ? "text-[#991B1B] bg-[#FEF2F2]/70"
                    : "text-ink"
                }`}
                title={hasEvent ? "دارای رویداد نمونه مدرسه" : undefined}
              >
                {toPersianDigits(day)}
              </span>
            );
          })}
        </div>
      </div>

      {/* Upcoming list */}
      <div className="mt-4 pt-3 border-t border-line space-y-2">
        {monthEvents.length > 0 ? (
          monthEvents.slice(0, 2).map((ev) => (
            <div key={ev.id} className="flex items-start gap-2 text-xs">
              <span className="shrink-0 px-2 py-0.5 rounded-md bg-brand-yellow-soft text-[#78350F] font-bold">
                {toPersianDigits(ev.jalaliDay)} {PERSIAN_MONTHS[ev.jalaliMonth - 1]}
              </span>
              <span className="text-ink font-medium truncate">{ev.title}</span>
            </div>
          ))
        ) : (
          <p className="text-xs text-[#4F6374]">در این ماه رویداد نمونه‌ای ثبت نشده است.</p>
        )}
      </div>
    </div>
  );
}
