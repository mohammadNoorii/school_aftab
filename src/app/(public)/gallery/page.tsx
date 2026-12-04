import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Alert } from "@/components/ui/Primitives";
import { GalleryLightboxGrid } from "@/components/gallery/GalleryLightboxGrid";

export const metadata: Metadata = {
  title: "گالری تصاویر مدرسه",
  description:
    "گالری دسته‌بندی‌شده تصاویر فضای مدرسه، کلاس‌ها، فعالیت‌ها و مناسبت‌های دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="گالری تصاویر و فضاهای مدرسه"
        description="مشاهده دسته‌بندی‌شده تصاویر نمونه از فضاها، کلاس‌ها و فعالیت‌ها با بزرگ‌نمایی دسترس‌پذیر صفحه‌کلید (Escape، قبلی و بعدی)."
        breadcrumbs={[{ label: "گالری تصاویر" }]}
        badge="رعایت کامل حریم خصوصی و رضایت اولیا"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        <Alert tone="info" title="رعایت اصول اخلاقی و حریم خصوصی دانش‌آموزان">
          در این نسخه از عکس‌های نمونه دارای مجوز آزاد و تصویر مرجع طراحی بسته استفاده شده است. هنگام بارگذاری عکس‌های واقعی مدرسه، تنها تصاویر دارای مجوز و رضایت والدین، و بدون درج نام کامل یا اطلاعات شخصی دانش‌آموزان منتشر می‌شوند.
        </Alert>

        <GalleryLightboxGrid />
      </div>
    </div>
  );
}
