import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Alert, Card, LinkButton } from "@/components/ui/Primitives";
import { FacilitiesShowcase } from "@/components/facilities/FacilitiesShowcase";

export const metadata: Metadata = {
  title: "امکانات و فضاهای مدرسه",
  description:
    "معرفی کلاس‌های درس، کتابخانه، حیاط و زمین ورزشی، آزمایشگاه علوم، نمازخانه و فضاهای خدماتی دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/facilities" },
};

export default function FacilitiesPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="امکانات و فضاهای آموزشی"
        description="مروری تصویری بر فضاهای آموزشی، فرهنگی، ورزشی و خدماتی مدرسه؛ تمامی عکس‌های فعلی نمونه با مجوز آزاد تا بارگذاری عکس‌های تاییدشده مدرسه هستند."
        breadcrumbs={[{ label: "امکانات مدرسه" }]}
        badge="فضاها با قابلیت بزرگ‌نمایی دسترس‌پذیر"
        actions={
          <>
            <LinkButton href="/gallery" variant="secondary" size="sm">
              گالری کامل تصاویر
            </LinkButton>
            <LinkButton href="/contact" variant="primary" size="sm">
              درخواست بازدید حضوری
            </LinkButton>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        <Alert tone="warning" title="یادداشت انتشار اطلاعات واقعی">
          در زمان راه‌اندازی نهایی، تنها امکانات واقعی و عکس‌های تاییدشده مدرسه پس از بررسی مدیریت منتشر خواهند شد. روی هر تصویر کلیک یا Enter بزنید تا نمای بزرگ باز شود.
        </Alert>

        <FacilitiesShowcase />

        <Card className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-navy">بازدید حضوری از محیط مدرسه</h2>
            <p className="text-sm text-[#4F6374]">
              بهترین راه اطمینان خانواده‌ها، دیدن فضاهای مدرسه از نزدیک در زمان هماهنگ‌شده است.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/gallery" variant="secondary">
              مشاهده گالری
            </LinkButton>
            <LinkButton href="/contact" variant="primary">
              ثبت درخواست بازدید
            </LinkButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
