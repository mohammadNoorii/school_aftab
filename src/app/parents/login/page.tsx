import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AaftabLogo } from "@/components/ui/AaftabLogo";
import { ParentLoginPanel } from "@/components/parents/ParentLoginPanel";

export const metadata: Metadata = {
  title: "ورود والدین",
  description:
    "صفحه ورود نمایشی والدین دبستان غیردولتی پسرانه آفتاب ارومیه برای مشاهده داشبورد، شهریه و ارتباط با معلم.",
  alternates: { canonical: "/parents/login" },
};

export default function ParentLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E5F2FC] via-surface-bg to-white flex flex-col">
      {/* Minimalist Auth Top Bar */}
      <header className="px-4 sm:px-8 py-4 flex items-center justify-between max-w-6xl w-full mx-auto">
        <Link href="/" aria-label="صفحه اصلی دبستان آفتاب">
          <AaftabLogo />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl text-sm font-semibold text-navy hover:bg-white border border-transparent hover:border-line"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>بازگشت به سایت مدرسه</span>
        </Link>
      </header>

      <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-8">
        <ParentLoginPanel />
      </main>

      <footer className="py-4 text-center text-xs text-[#4F6374] px-4">
        دبستان غیردولتی پسرانه آفتاب (ارومیه) — رابط نمایشی ورود والدین بدون ذخیره اطلاعات واقعی
      </footer>
    </div>
  );
}
