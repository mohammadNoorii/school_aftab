import React from "react";
import type { Metadata } from "next";
import { Compass, Target, HeartHandshake, UserSquare2, Eye, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Alert, Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "درباره دبستان آفتاب",
  description:
    "آشنایی با داستان، چشم‌انداز، ارزش‌ها، رویکرد تربیتی و معرفی جایگاه مدیریت در دبستان غیردولتی پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/about" },
};

const CORE_VALUES = [
  {
    title: "یادگیری همراه با شوق",
    body: "پرهیز از فضای پراضطراب و تمرکز بر کنجکاوی طبیعی کودکان دوره ابتدایی.",
  },
  {
    title: "احترام و ادب فردی",
    body: "پرورش مهارت گفت‌وگو، مسئولیت‌پذیری و احترام به خود و دیگران.",
  },
  {
    title: "شفافیت با خانواده‌ها",
    body: "در جریان گذاشتن صادقانه والدین درباره روند رشد تحصیلی و تربیتی.",
  },
  {
    title: "ایمنی و سلامت محیط",
    body: "توجه مداوم به استانداردهای بهداشتی، ایمنی فیزیکی و آرامش روانی دانش‌آموزان.",
  },
];

const PLACEHOLDER_FACTS = [
  { label: "شهر و نشانی", value: "ارومیه — [نشانی دقیق پس از تایید درج می‌شود]" },
  { label: "سال تأسیس", value: "[اطلاعات سال تأسیس پس از تایید مدرسه درج می‌شود]" },
  { label: "میانگین ظرفیت کلاس", value: "[ظرفیت مصوب هر پایه پس از تایید اعلام می‌شود]" },
  { label: "شماره مجوز و کُد مدرسه", value: "[کد رسمی پس از دریافت مستندات درج می‌شود]" },
];

export default function AboutPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="درباره دبستان آفتاب"
        description="آشنایی با نگاه آموزشی، ارزش‌های تربیتی و همکاری صمیمی خانه و مدرسه در دبستان غیردولتی پسرانه آفتاب ارومیه."
        breadcrumbs={[{ label: "درباره ما" }]}
        badge="متن معرفی نمونه — قابل ویرایش توسط مدرسه"
        actions={
          <>
            <LinkButton href="/contact" variant="secondary" size="sm">
              درخواست بازدید حضوری
            </LinkButton>
            <LinkButton href="/admissions" variant="primary" size="sm">
              شروع ثبت‌نام
            </LinkButton>
          </>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Editable Narrative & Image */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <StatusBadge tone="demo">محتوای روایت نمونه (قابل ویرایش)</StatusBadge>
            <h2 className="text-2xl font-bold text-navy">داستان و رویکرد آموزشی دبستان</h2>
            <p className="text-ink leading-relaxed">
              دبستان غیردولتی پسرانه آفتاب با هدف ایجاد محیطی متوازن میان آموزش اصولی، نشاط کودکی و تربیت اخلاقی طراحی شده است. در دوره ابتدایی، پایه اعتمادبه‌نفس، علاقه به یادگیری و مهارت‌های اجتماعی شکل می‌گیرد؛ از همین رو رویکرد ما بر همراهی صبورانه با هر دانش‌آموز استوار است.
            </p>
            <p className="text-ink leading-relaxed">
              این متن به‌عنوان پیش‌نویس معرفی مدرسه تنظیم شده است تا مدیریت محترم دبستان بتواند پیش از انتشار نهایی، تاریخچه واقعی تأسیس، دستاوردهای تاییدشده و جزییات بومی ارومیه را جایگزین آن کند.
            </p>
            <Alert tone="info" title="شفافیت اطلاعات">
              برای پایبندی به صداقت با خانواده‌ها، هیچ عدد، رتبه یا ادعای رسمی بدون تایید مستند در این صفحه درج نشده است.
            </Alert>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-card bg-white">
              <img
                src="/images/school-building.webp"
                alt="عکس نمونه از نمای ساختمان آموزشی و محوطه سبز"
                width={800}
                height={500}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-navy">چشم‌انداز مدرسه (نمونه)</h2>
            <p className="text-sm sm:text-base text-[#4F6374] leading-relaxed">
              تبدیل‌شدن به محیطی الهام‌بخش و مورد اعتماد خانواده‌های ارومیه که در آن دانش‌آموزان دوره ابتدایی با کنجکاوی سالم، ادب اجتماعی و مهارت‌های بنیادی قوی برای سال‌های آینده آماده شوند.
            </p>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="w-11 h-11 rounded-xl bg-brand-yellow-soft text-[#B45309] flex items-center justify-center">
              <Target className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-bold text-navy">مأموریت آموزشی و پرورشی (نمونه)</h2>
            <p className="text-sm sm:text-base text-[#4F6374] leading-relaxed">
              ارائه آموزش منظم، استفاده از روش‌های فعال و تجربی متناسب با سن کودکان، حفظ سلامت عاطفی دانش‌آموزان و برقراری ارتباط سازنده با والدین.
            </p>
          </Card>
        </section>

        {/* Core Values */}
        <section className="space-y-5">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy">ارزش‌های محوری</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_VALUES.map((val) => (
              <Card key={val.title} className="p-5">
                <CheckCircle2 className="w-5 h-5 text-[#14532D] mb-2.5" aria-hidden="true" />
                <h3 className="text-base font-bold text-navy mb-1.5">{val.title}</h3>
                <p className="text-sm text-[#4F6374] leading-relaxed">{val.body}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Educational Approach & Home-School Partnership + Principal Placeholder */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="w-6 h-6 text-[#1F75AD]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-navy">رویکرد تربیتی و پیوند خانه و مدرسه</h2>
            </div>
            <p className="text-sm sm:text-base text-ink leading-relaxed">
              دوره دبستان زمانی است که عادت‌های مطالعه، شیوه دوستیابی و نگاه کودک به مدرسه شکل می‌گیرد. ما بر این باوریم که بهترین نتیجه تربیتی زمانی به دست می‌آید که مدرسه و خانواده هم‌صدا و هم‌مسیر باشند.
            </p>
            <ul className="space-y-2 text-sm text-[#4F6374] list-disc list-inside">
              <li>برگزاری نشست‌های منظم آشنایی و گزارش پیشرفت با اولیا (زمان‌بندی پس از تایید مدرسه)</li>
              <li>تاکید بر گفت‌وگو و تشویق مثبت به جای فشارهای اضطراب‌زا</li>
              <li>اطلاع‌رسانی شفاف برنامه‌ها و رویدادها از طریق تقویم و پنل والدین</li>
            </ul>
          </Card>

          <Card className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-b from-white to-surface-bg">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-navy">معرفی مدیریت دبستان</span>
                <StatusBadge tone="demo">Placeholder</StatusBadge>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-brand-blue-soft border border-line-strong flex items-center justify-center shrink-0">
                  <UserSquare2 className="w-10 h-10 text-[#1F75AD]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy">
                    [نام و نام خانوادگی مدیر مدرسه]
                  </h3>
                  <p className="text-xs text-[#4F6374] mt-1">
                    سمت: مدیر {SCHOOL_INFO.name}
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#4F6374] leading-relaxed">
                پیام خوشامدگویی مدیریت، سوابق تحصیلی و تصویر پرسنلی رسمی پس از تایید مدرسه در این بخش قرار می‌گیرد.
              </p>
            </div>
            <div className="pt-4">
              <LinkButton href="/staff" variant="secondary" size="sm" className="w-full">
                مشاهده ساختار کادر آموزشی
              </LinkButton>
            </div>
          </Card>
        </section>

        {/* Placeholder Facts */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-navy">اطلاعات پایه مدرسه (جایگاه داده‌های رسمی)</h2>
            <StatusBadge tone="demo">بدون آمار ساختگی</StatusBadge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLACEHOLDER_FACTS.map((fact) => (
              <Card key={fact.label} className="p-4">
                <p className="text-xs font-semibold text-[#1F75AD] mb-1">{fact.label}</p>
                <p className="text-sm font-medium text-navy leading-relaxed">{fact.value}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <Card className="p-6 sm:p-8 bg-navy text-white border-none flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              مایل به بازدید از فضای دبستان آفتاب هستید؟
            </h2>
            <p className="text-sm text-[#DCECF9]">
              برای هماهنگی بازدید حضوری یا شروع فرایند پیش‌ثبت‌نام از مسیرهای زیر اقدام کنید.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LinkButton href="/contact" variant="primary" size="md">
              درخواست بازدید
            </LinkButton>
            <LinkButton href="/admissions" variant="secondary" size="md">
              صفحه ثبت‌نام
            </LinkButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
