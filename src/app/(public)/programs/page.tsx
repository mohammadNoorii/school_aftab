import React from "react";
import type { Metadata } from "next";
import { BookOpenCheck, Sparkles, CheckCircle2, Layers } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Alert, Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import {
  CORE_SKILLS,
  EXTRACURRICULAR_SAMPLES,
  GRADE_PROGRAMS,
} from "@/data/schoolData";

export const metadata: Metadata = {
  title: "برنامه‌ها و پایه‌های تحصیلی",
  description:
    "آشنایی با پایه‌های اول تا ششم ابتدایی، مهارت‌های پایه، و برنامه‌های مکمل نمونه در دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="برنامه‌ها و پایه‌های تحصیلی"
        description="معرفی رویکرد یادگیری در دوره اول و دوم ابتدایی، مهارت‌های بنیادی و فوق‌برنامه‌های نمونه تا زمان تایید برنامه نهایی مدرسه."
        breadcrumbs={[{ label: "برنامه‌ها و پایه‌ها" }]}
        badge="سرفصل‌های نمونه — قابل تکمیل توسط شورای آموزشی"
        actions={
          <>
            <LinkButton href="/contact" variant="secondary" size="sm">
              درخواست مشاوره و بازدید
            </LinkButton>
            <LinkButton href="/admissions" variant="primary" size="sm">
              شروع ثبت‌نام
            </LinkButton>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        <Alert tone="info" title="درباره محتوای برنامه‌ها">
          این صفحه چارچوب عمومی اهداف آموزشی پایه‌های اول تا ششم را نمایش می‌دهد. برنامه‌های هفتگی قطعی و فهرست کلاس‌های فوق‌برنامه پس از تایید رسمی مدیریت و شورای آموزشی منتشر می‌شود.
        </Alert>

        {/* Grade Cards */}
        <section className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy">معرفی پایه‌های اول تا ششم ابتدایی</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {GRADE_PROGRAMS.map((grade) => (
              <Card
                key={grade.id}
                className="p-6 flex flex-col justify-between gap-4 hover:border-brand-blue transition-colors"
              >
                <div id={grade.id} className="space-y-3 scroll-mt-28">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-blue-soft text-navy">
                      {grade.cycleLabel}
                    </span>
                    <StatusBadge tone="demo">نمونه</StatusBadge>
                  </div>

                  <h3 className="text-xl font-bold text-navy">{grade.gradeTitle}</h3>
                  <p className="text-xs text-[#4F6374]">{grade.ageRangeNote}</p>
                  <p className="text-sm text-ink leading-relaxed">{grade.overview}</p>

                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-bold text-navy">اهداف کلی پایه:</p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#4F6374]">
                      {grade.goals.map((goal) => (
                        <li key={goal} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-line">
                  <p className="text-xs font-bold text-navy mb-2">نمونه فعالیت‌ها:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {grade.sampleActivities.map((act) => (
                      <span
                        key={act}
                        className="px-2.5 py-1 rounded-lg bg-surface-bg border border-line text-xs text-ink"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Core Skills */}
        <section className="space-y-5">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy">مهارت‌های پایه در مسیر آموزش</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_SKILLS.map((skill) => (
              <Card key={skill.title} className="p-5 bg-white">
                <h3 className="text-base font-bold text-navy mb-2">{skill.title}</h3>
                <p className="text-sm text-[#4F6374] leading-relaxed">{skill.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Extracurriculars */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-navy">برنامه‌های مکمل و فوق‌برنامه</h2>
            </div>
            <StatusBadge tone="demo">برچسب نمونه تا تایید مدرسه</StatusBadge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXTRACURRICULAR_SAMPLES.map((item) => (
              <Card key={item.title} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-brand-yellow-soft text-[#78350F] font-semibold shrink-0 w-fit">
                  {item.tag}
                </span>
              </Card>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <Card className="p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-gradient-to-l from-[#E9F4FC] to-white">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-navy">پرسشی درباره تناسب پایه یا برنامه درسی دارید؟</h2>
            <p className="text-sm text-[#4F6374]">
              می‌توانید درخواست مشاوره و بازدید بفرستید یا فرایند پیش‌ثبت‌نام نمایشی را شروع کنید.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/contact" variant="secondary">
              درخواست مشاوره و بازدید
            </LinkButton>
            <LinkButton href="/admissions" variant="primary">
              آغاز ثبت‌نام
            </LinkButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
