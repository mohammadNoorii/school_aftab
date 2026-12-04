"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Wallet, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Primitives";

export function QuickTrackingWidget() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim();
    if (cleaned) {
      router.push(`/admissions/tracking?code=${encodeURIComponent(cleaned)}`);
    } else {
      router.push("/admissions/tracking");
    }
  };

  return (
    <div className="space-y-4 h-full flex flex-col justify-between">
      <div className="bg-white border border-line rounded-2xl p-5 shadow-soft">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-9 h-9 rounded-xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center">
            <Search className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-navy">پیگیری وضعیت ثبت‌نام</h3>
            <p className="text-xs text-[#4F6374]">استعلام نمایشی با کد پیگیری</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="home-tracking-code" className="sr-only">
              کد پیگیری ثبت‌نام
            </label>
            <input
              id="home-tracking-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="مثال: AFT-1405-101"
              dir="ltr"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-line-strong bg-surface-bg text-sm text-ink text-start placeholder:text-end"
            />
          </div>
          <Button type="submit" variant="navy" className="w-full">
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>جست‌وجوی وضعیت</span>
          </Button>
        </form>
      </div>

      {/* Tuition shortcut card like alternate reference */}
      <div className="bg-gradient-to-br from-brand-yellow-soft to-white border border-[#F4B62E]/45 rounded-2xl p-5 shadow-soft flex flex-col justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-brand-yellow text-navy flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-base font-bold text-navy">شهریه و پنل والدین</h3>
            <p className="text-xs text-[#4F6374] mt-1 leading-relaxed">
              مشاهده اقساط، پرداخت نمایشی و ارتباط با معلم در پنل اختصاصی خانواده‌ها
            </p>
          </div>
        </div>
        <Link
          href="/parents/login"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white border border-line-strong text-sm font-semibold text-navy hover:bg-brand-blue-soft transition-colors"
        >
          <span>ورود به پنل والدین</span>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
