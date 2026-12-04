import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck2, ListChecks, SearchCheck, ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { AdmissionsStepperForm } from "@/components/admissions/AdmissionsStepperForm";

export const metadata: Metadata = {
  title: "راهنمای ثبت‌نام و پیش‌ثبت‌نام آنلاین",
  description:
    "آشنایی با مراحل ثبت‌نام، مدارک موردنیاز و فرم چندمرحله‌ای پیش‌ثبت‌نام نمایشی دبستان غیردولتی پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/admissions" },
};

const REQUIRED_DOCUMENTS = [
  { title: "اصل و تصویر شناسنامه دانش‌آموز و والدین", status: "استاندارد عمومی ثبت‌نام" },
  { title: "گواهی سنجش سلامت و آمادگی تحصیلی (ویژه پایه اول)", status: "طبق ضوابط آموزش و پرورش" },
  { title: "پرونده تحصیلی و کارنامه سال قبل (پایه‌های دوم تا ششم)", status: "در صورت انتقال از مدرسه دیگر" },
  { title: "فرم تایید مدارک، تعداد عکس پرسنلی و ضوابط داخلی مدرسه", status: "نیازمند تکمیل توسط مدرسه" },
  { title: "زمان‌بندی نهایی ثبت‌نام و تعرفه مصوب شهریه", status: "نیازمند تکمیل توسط مدرسه" },
];

const PROCESS_OVERVIEW = [
  { step: "۱", title: "تکمیل فرم پیش‌ثبت‌نام", desc: "ارسال اطلاعات اولیه پایه و راه ارتباطی" },
  { step: "۲", title: "تماس و هماهنگی بازدید", desc: "تعیین زمان بازدید حضوری در ارومیه" },
  { step: "۳", title: "گفت‌وگوی آشنایی و بررسی مدارک", desc: "آشنایی با خانواده و تحویل مدارک مصوب" },
  { step: "۴", title: "تایید و تکمیل ثبت‌نام", desc: "دریافت وضعیت نهایی در بخش پیگیری" },
];

export default function AdmissionsPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="راهنمای ثبت‌نام و شروع درخواست"
        description="خانواده‌های گرامی می‌توانند در این صفحه با روند پذیرش و مدارک موردنیاز آشنا شوند و پیش‌نویس درخواست خود را در فرم چندمرحله‌ای آزمایشی ثبت کنند."
        breadcrumbs={[{ label: "ثبت‌نام" }]}
        badge="بخش ثبت‌نام نمایشی فرانت‌اند"
        actions={
          <LinkButton href="/admissions/tracking" variant="secondary" size="sm">
            <SearchCheck className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
            <span>پیگیری وضعیت درخواست</span>
          </LinkButton>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Process Overview */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <ListChecks className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
            <h2 className="text-xl font-bold text-navy">مراحل آشنایی و ثبت‌نام</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS_OVERVIEW.map((item) => (
              <Card key={item.step} className="p-4 flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-brand-yellow text-navy font-bold flex items-center justify-center shrink-0">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-navy">{item.title}</h3>
                  <p className="text-xs text-[#4F6374] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Stepper Form */}
          <div className="lg:col-span-8">
            <AdmissionsStepperForm />
          </div>

          {/* Required Docs & Mini FAQ */}
          <aside className="lg:col-span-4 space-y-6">
            <Card className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-navy">شرایط و مدارک موردنیاز</h2>
              </div>
              <ul className="space-y-3">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li key={doc.title} className="pb-3 border-b border-line last:border-none last:pb-0">
                    <p className="text-sm font-semibold text-navy">{doc.title}</p>
                    <StatusBadge
                      tone={doc.status.includes("نیازمند تکمیل") ? "demo" : "neutral"}
                      className="mt-1.5"
                    >
                      {doc.status}
                    </StatusBadge>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-5 sm:p-6 space-y-3 bg-brand-blue-soft/45 border-brand-blue/30">
              <h2 className="text-base font-bold text-navy">پرسش‌های کوتاه ثبت‌نام</h2>
              <div className="space-y-2.5 text-xs sm:text-sm text-ink">
                <p>
                  <strong>آیا پیش‌ثبت‌نام آنلاین به معنی ثبت‌نام قطعی است؟</strong> خیر، ثبت‌نام قطعی پس از بازدید حضوری و بررسی مدارک انجام می‌شود.
                </p>
                <p>
                  <strong>چگونه وضعیت درخواست را ببینم؟</strong> از طریق صفحه مستقل پیگیری ثبت‌نام با کد رهگیری خود اقدام کنید.
                </p>
              </div>
              <div className="pt-2 flex flex-col gap-2">
                <LinkButton href="/admissions/tracking" variant="navy" size="sm">
                  ورود به صفحه پیگیری ثبت‌نام
                </LinkButton>
                <Link
                  href="/faq"
                  className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#1F75AD] hover:underline min-h-[36px]"
                >
                  <span>مشاهده همه پرسش‌های پرتکرار</span>
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
