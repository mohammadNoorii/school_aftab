"use client";

import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button, Card, LinkButton } from "@/components/ui/Primitives";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-surface-bg">
      <Card className="max-w-lg w-full p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#FEE2E2] text-[#991B1B] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-7 h-7" aria-hidden="true" />
        </div>
        <h1 className="text-xl font-bold text-navy">خطایی در بارگذاری صفحه رخ داد</h1>
        <p className="text-sm text-[#4F6374] leading-relaxed">
          لطفاً یک بار دیگر تلاش کنید یا به صفحه اصلی دبستان آفتاب بازگردید.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button type="button" variant="primary" onClick={reset}>
            تلاش مجدد
          </Button>
          <LinkButton href="/" variant="secondary">
            بازگشت به صفحه اصلی
          </LinkButton>
        </div>
      </Card>
    </div>
  );
}
