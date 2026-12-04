import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { LinkButton, Skeleton } from "@/components/ui/Primitives";
import { TrackingLookupPanel } from "@/components/admissions/TrackingLookupPanel";

export const metadata: Metadata = {
  title: "پیگیری وضعیت ثبت‌نام",
  description:
    "استعلام وضعیت پیش‌ثبت‌نام نمایشی با کد پیگیری و مشاهده مراحل بررسی پرونده در دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/admissions/tracking" },
};

export default function AdmissionTrackingPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="پیگیری وضعیت درخواست ثبت‌نام"
        description="وضعیت درخواست پیش‌ثبت‌نام را با کد پیگیری و چهار رقم پایانی شماره همراه سرپرست استعلام بگیرید."
        breadcrumbs={[
          { label: "ثبت‌نام", href: "/admissions" },
          { label: "پیگیری درخواست" },
        ]}
        badge="استعلام با داده نمایشی (Mock)"
        actions={
          <LinkButton href="/admissions" variant="secondary" size="sm">
            بازگشت به صفحه ثبت‌نام
          </LinkButton>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-16" />
              <Skeleton className="h-64" />
            </div>
          }
        >
          <TrackingLookupPanel />
        </Suspense>
      </div>
    </div>
  );
}
