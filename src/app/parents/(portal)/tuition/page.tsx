import React from "react";
import type { Metadata } from "next";
import { Card } from "@/components/ui/Primitives";
import { TuitionPaymentSimulator } from "@/components/parents/TuitionPaymentSimulator";

export const metadata: Metadata = {
  title: "شهریه و سوابق پرداخت (نمایشی)",
  description:
    "مشاهده اقساط نمونه شهریه، سررسید شمسی و شبیه‌سازی حالات پرداخت در پنل والدین دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/parents/tuition" },
};

export default function ParentTuitionPage() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-navy">شهریه و سوابق پرداخت</h1>
        <p className="text-sm text-[#4F6374] mt-1">
          نمای آزمایشی مدیریت اقساط و آزمایش جریان پرداخت در پنل والدین
        </p>
      </Card>

      <TuitionPaymentSimulator />
    </div>
  );
}
