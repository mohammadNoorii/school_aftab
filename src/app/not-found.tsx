import React from "react";
import { Compass } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Card, LinkButton } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 bg-surface-bg py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center mx-auto">
              <Compass className="w-8 h-8" aria-hidden="true" />
            </div>
            <p className="text-4xl font-bold text-navy">۴۰۴</p>
            <h1 className="text-2xl font-bold text-navy">صفحه موردنظر پیدا نشد</h1>
            <p className="text-sm sm:text-base text-[#4F6374] leading-relaxed">
              ممکن است نشانی صفحه تغییر کرده باشد یا مسیر واردشده صحیح نباشد. می‌توانید از مسیرهای زیر به صفحات اصلی دبستان آفتاب بازگردید.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <LinkButton href="/" variant="primary">
                بازگشت به صفحه اصلی
              </LinkButton>
              <LinkButton href="/admissions" variant="secondary">
                راهنمای ثبت‌نام
              </LinkButton>
              <LinkButton href="/news" variant="secondary">
                اخبار و اطلاعیه‌ها
              </LinkButton>
              <LinkButton href="/contact" variant="ghost">
                تماس با مدرسه
              </LinkButton>
            </div>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
