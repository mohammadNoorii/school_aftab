import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Card, LinkButton } from "@/components/ui/Primitives";
import { FaqExplorer } from "@/components/faq/FaqExplorer";

export const metadata: Metadata = {
  title: "پرسش‌های پرتکرار (FAQ)",
  description:
    "پاسخ به پرسش‌های پرتکرار درباره ثبت‌نام، برنامه‌های آموزشی، ارتباط با مدرسه، شهریه و پنل والدین دبستان پسرانه آفتاب.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="پرسش‌های پرتکرار خانواده‌ها"
        description="پاسخ به سوالات رایج در موضوعات ثبت‌نام، برنامه‌های آموزشی، ارتباط با مدرسه، شهریه و پنل والدین. موارد نیازمند تایید رسمی مدرسه صریحاً علامت‌گذاری شده‌اند."
        breadcrumbs={[{ label: "پرسش‌های پرتکرار" }]}
        actions={
          <LinkButton href="/contact" variant="primary" size="sm">
            پرسش خود را بپرسید
          </LinkButton>
        }
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        <FaqExplorer />

        <Card className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-navy">پاسخ سوال خود را پیدا نکردید؟</h2>
            <p className="text-sm text-[#4F6374]">
              از صفحه تماس با ما پیام بفرستید تا راهنمایی لازم ارائه شود.
            </p>
          </div>
          <LinkButton href="/contact" variant="primary" size="sm">
            رفتن به صفحه تماس
          </LinkButton>
        </Card>
      </div>
    </div>
  );
}
