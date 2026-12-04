import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  PenLine,
  SearchCheck,
  Users,
  CalendarDays,
  Newspaper,
  PhoneCall,
  Award,
  ShieldCheck,
  TrendingUp,
  Handshake,
  ArrowLeft,
  BookOpen,
  Building2,
  Sparkles,
  Images,
} from "lucide-react";
import { LinkButton, Card, StatusBadge } from "@/components/ui/Primitives";
import { MiniJalaliCalendar } from "@/components/home/MiniJalaliCalendar";
import { QuickTrackingWidget } from "@/components/home/QuickTrackingWidget";
import { FACILITIES, GALLERY_ITEMS, GRADE_PROGRAMS, NEWS_ARTICLES } from "@/data/schoolData";

export const metadata: Metadata = {
  title: {
    absolute: "دبستان غیردولتی پسرانه آفتاب | ارومیه — هر روز، یک کشف تازه",
  },
  description:
    "صفحه اصلی دبستان غیردولتی پسرانه آفتاب در ارومیه: آشنایی با برنامه‌های آموزشی، فضاهای مدرسه، اخبار، تقویم، ثبت‌نام آنلاین و پنل والدین.",
  alternates: { canonical: "/" },
};

const QUICK_SHORTCUTS = [
  { href: "/admissions", label: "ثبت‌نام آنلاین", sub: "آغاز درخواست", Icon: PenLine },
  { href: "/admissions/tracking", label: "پیگیری ثبت‌نام", sub: "استعلام وضعیت", Icon: SearchCheck },
  { href: "/parents/login", label: "پنل والدین", sub: "ورود خانواده", Icon: Users },
  { href: "/calendar", label: "تقویم آموزشی", sub: "برنامه رویدادها", Icon: CalendarDays },
  { href: "/news", label: "اخبار و اطلاعیه‌ها", sub: "تازه‌های مدرسه", Icon: Newspaper },
  { href: "/contact", label: "تماس با ما", sub: "نشانی و پیام", Icon: PhoneCall },
];

const VALUE_PILLARS = [
  {
    title: "آموزش باکیفیت و اصولی",
    description: "تمرکز بر سواد پایه، فهم مفهومی دروس و پرهیز از حفظ‌محوری صرف.",
    Icon: Award,
  },
  {
    title: "محیطی امن، منظم و شاد",
    description: "ایجاد فضای صمیمی و ایمن برای رشد عاطفی و اجتماعی پسران دوره ابتدایی.",
    Icon: ShieldCheck,
  },
  {
    title: "رشد فردی و کشف استعداد",
    description: "توجه به تفاوت‌های یادگیری و تقویت اعتمادبه‌نفس در هر دانش‌آموز.",
    Icon: TrendingUp,
  },
  {
    title: "ارتباط نزدیک با خانواده‌ها",
    description: "همراهی شفاف و مستمر میان اولیا و آموزگاران در طول سال تحصیلی.",
    Icon: Handshake,
  },
];

export default function HomePage() {
  const latestNews = NEWS_ARTICLES.slice(0, 3);
  const featuredFacilities = FACILITIES.slice(0, 3);
  const galleryPreview = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="bg-surface-bg">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E3F2FD] via-[#F2F8FE] to-surface-bg pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Text & CTAs (First in mobile order) */}
            <div className="lg:col-span-5 space-y-5 text-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-line shadow-soft text-xs font-semibold text-navy">
                <span className="w-2 h-2 rounded-full bg-brand-yellow" aria-hidden="true" />
                <span>دبستان غیردولتی پسرانه آفتاب • ارومیه</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-navy leading-tight">
                اینجا هر روز،
                <span className="block text-[#1F75AD] mt-1">یک کشف تازه است</span>
              </h1>

              <p className="text-sm sm:text-base text-[#3E5263] leading-relaxed max-w-xl">
                یادگیری باکیفیت، رشد فردی، اعتمادبه‌نفس و شادی در کنار هم؛ فضایی استاندارد و خانواده‌محور برای دانش‌آموزان دوره اول و دوم ابتدایی.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LinkButton href="/admissions" variant="primary" size="lg">
                  <PenLine className="w-5 h-5" aria-hidden="true" />
                  <span>شروع ثبت‌نام</span>
                </LinkButton>
                <LinkButton href="/about" variant="secondary" size="lg">
                  <BookOpen className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
                  <span>آشنایی با مدرسه</span>
                </LinkButton>
              </div>
            </div>

            {/* Hero Photograph */}
            <div className="lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-card bg-white">
                <img
                  src="/images/hero-students.webp"
                  alt="دانش‌آموزان دبستان پسرانه آفتاب در حال مطالعه و یادگیری کنار هم"
                  width={980}
                  height={352}
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Shortcuts Bar */}
      <section aria-label="دسترسی سریع خدمات" className="-mt-4 sm:-mt-6 relative z-10 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {QUICK_SHORTCUTS.map(({ href, label, sub, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group bg-white border border-line rounded-2xl p-4 shadow-soft hover:shadow-card hover:border-brand-blue transition-all flex flex-col items-center text-center min-h-[104px] justify-center"
              >
                <span className="w-11 h-11 rounded-xl bg-brand-blue-soft text-[#1F75AD] group-hover:bg-brand-yellow group-hover:text-navy transition-colors flex items-center justify-center mb-2.5">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-navy">{label}</span>
                <span className="text-[11px] text-[#4F6374] mt-0.5">{sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About & Why Aaftab */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <StatusBadge tone="info">معرفی کوتاه مدرسه</StatusBadge>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">چرا دبستان پسرانه آفتاب؟</h2>
              <p className="text-sm sm:text-base text-[#4F6374]">
                تمرکز ما بر ایجاد محیطی آرام، منظم و انگیزه‌بخش است تا هر دانش‌آموز با شوق به مدرسه بیاید و مهارت‌های پایه زندگی و تحصیل را عمیق بیاموزد.
              </p>
            </div>
            <LinkButton href="/about" variant="secondary" size="sm">
              <span>درباره دبستان آفتاب</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </LinkButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VALUE_PILLARS.map(({ title, description, Icon }) => (
              <Card key={title} className="p-5 hover:border-brand-blue transition-colors">
                <div className="w-11 h-11 rounded-xl bg-brand-yellow-soft text-navy flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-navy mb-2">{title}</h3>
                <p className="text-sm text-[#4F6374] leading-relaxed">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Programs Preview */}
      <section className="py-10 sm:py-14 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <StatusBadge tone="neutral">ساختار آموزشی</StatusBadge>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">پایه‌ها و برنامه‌های تحصیلی</h2>
              <p className="text-sm sm:text-base text-[#4F6374]">
                برنامه‌ریزی مرحله‌به‌مرحله برای دوره اول (اول تا سوم) و دوره دوم (چهارم تا ششم) ابتدایی.
              </p>
            </div>
            <LinkButton href="/programs" variant="secondary" size="sm">
              <span>مشاهده همه پایه‌ها</span>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </LinkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GRADE_PROGRAMS.slice(0, 3).map((prog) => (
              <Card key={prog.id} className="p-5 bg-surface-bg/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-blue-soft text-navy">
                      {prog.cycleLabel}
                    </span>
                    <Sparkles className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-2">{prog.gradeTitle}</h3>
                  <p className="text-sm text-[#4F6374] leading-relaxed mb-4">{prog.overview}</p>
                </div>
                <Link
                  href={`/programs#${prog.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F75AD] hover:underline min-h-[40px]"
                >
                  <span>جزئیات برنامه پایه</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Facilities */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <StatusBadge tone="info">فضاها و امکانات (نمونه)</StatusBadge>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">فضاها و کلاس‌های ما</h2>
              <p className="text-sm sm:text-base text-[#4F6374]">
                آشنایی با کلاس‌های درس، کتابخانه، حیاط ورزشی و کارگاه علوم دبستان آفتاب.
              </p>
            </div>
            <LinkButton href="/facilities" variant="secondary" size="sm">
              <Building2 className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
              <span>مشاهده همه امکانات</span>
            </LinkButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredFacilities.map((item) => (
              <Card key={item.id} as="article" className="overflow-hidden flex flex-col">
                <div className="aspect-[16/10] bg-surface-subtle overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-[#1F75AD]">{item.category}</span>
                    <h3 className="text-base font-bold text-navy mt-1 mb-2">{item.title}</h3>
                    <p className="text-sm text-[#4F6374] leading-relaxed">{item.description}</p>
                  </div>
                  <Link
                    href="/facilities"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-[#1F75AD] min-h-[40px]"
                  >
                    <span>بررسی فضاها</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. News + Calendar + Quick Tracking Grid */}
      <section className="py-10 sm:py-14 bg-white border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Latest News */}
            <div className="lg:col-span-5 bg-surface-bg border border-line rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-9 h-9 rounded-xl bg-brand-yellow-soft text-navy flex items-center justify-center">
                      <Newspaper className="w-5 h-5 text-[#B45309]" aria-hidden="true" />
                    </span>
                    <h2 className="text-lg font-bold text-navy">آخرین اخبار و اطلاعیه‌ها</h2>
                  </div>
                  <Link
                    href="/news"
                    className="text-xs font-semibold text-[#1F75AD] hover:underline inline-flex items-center gap-1 min-h-[36px]"
                  >
                    <span>مشاهده همه</span>
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {latestNews.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/news/${article.slug}`}
                      className="group block bg-white border border-line rounded-xl p-3.5 hover:border-brand-blue transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-brand-blue-soft text-navy font-semibold">
                          {article.category}
                        </span>
                        <span className="text-[#4F6374]">{article.jalaliDate}</span>
                      </div>
                      <h3 className="text-sm font-bold text-navy group-hover:text-[#1F75AD] leading-snug">
                        {article.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#4F6374] mt-4">
                تمامی خبرهای فعلی نمونه ساختار محتوا هستند.
              </p>
            </div>

            {/* Calendar Widget */}
            <div className="lg:col-span-4">
              <MiniJalaliCalendar />
            </div>

            {/* Quick Tracking & Parent Portal */}
            <div className="lg:col-span-3">
              <QuickTrackingWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Gallery Preview */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">گالری تصاویر مدرسه</h2>
              <p className="text-sm text-[#4F6374]">
                عکس‌های نمونه از محیط کتابخانه، کلاس‌ها و فعالیت‌های مدرسه (آماده جایگزینی با تصاویر تاییدشده مدرسه).
              </p>
            </div>
            <LinkButton href="/gallery" variant="secondary" size="sm">
              <Images className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
              <span>مشاهده همه تصاویر</span>
            </LinkButton>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryPreview.map((tile) => (
              <Link
                key={tile.id}
                href="/gallery"
                className="group bg-white border border-line rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all"
              >
                <div className="aspect-[16/10] bg-surface-subtle overflow-hidden">
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    width={tile.width}
                    height={tile.height}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                  />
                </div>
                <div className="p-3">
                  <p className="text-xs sm:text-sm font-semibold text-navy truncate">{tile.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Bottom Visit & Registration CTA Banner */}
      <section className="pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-l from-navy via-[#174875] to-[#236EA4] rounded-3xl p-7 sm:p-10 text-white shadow-elevated flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-brand-yellow text-xs font-semibold">
                دعوت به بازدید حضوری در ارومیه
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                قدم اول یک تجربه شیرین، همین‌جاست
              </h2>
              <p className="text-sm sm:text-base text-[#DCECF9] leading-relaxed">
                برای آشنایی نزدیک‌تر با فضای کلاس‌ها، امکانات آموزشی و فرایند پذیرش، درخواست بازدید حضوری بفرستید یا فرم پیش‌ثبت‌نام نمایشی را آغاز کنید.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <LinkButton href="/contact" variant="primary" size="lg">
                <span>درخواست بازدید از مدرسه</span>
              </LinkButton>
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-xl border border-white/35 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-colors"
              >
                راهنمای ثبت‌نام
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
