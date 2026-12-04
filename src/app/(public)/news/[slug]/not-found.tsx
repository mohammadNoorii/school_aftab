import React from "react";
import { Newspaper } from "lucide-react";
import { Card, LinkButton } from "@/components/ui/Primitives";

export default function NewsArticleNotFound() {
  return (
    <div className="bg-surface-bg py-16 px-4">
      <div className="max-w-xl mx-auto">
        <Card className="p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center mx-auto">
            <Newspaper className="w-7 h-7" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-navy">خبر موردنظر یافت نشد</h1>
          <p className="text-sm text-[#4F6374] leading-relaxed">
            ممکن است نشانی خبر نادرست باشد یا این مطلب از فهرست اخبار نمونه حذف شده باشد.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <LinkButton href="/news" variant="primary">
              بازگشت به فهرست اخبار
            </LinkButton>
            <LinkButton href="/" variant="secondary">
              صفحه اصلی
            </LinkButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
