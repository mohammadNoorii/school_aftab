import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageSquare, Share2 } from "lucide-react";
import { AaftabLogo } from "@/components/ui/AaftabLogo";
import { SCHOOL_INFO } from "@/data/schoolData";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white border-t-4 border-brand-yellow relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <AaftabLogo darkText={false} />
            <p className="text-sm text-[#DCECF9] leading-relaxed">
              محیطی شاد، امن و خانواده‌محور برای یادگیری و رشد همه‌جانبه دانش‌آموزان دوره ابتدایی در شهر ارومیه.
            </p>
            <p className="inline-block text-xs px-3 py-1.5 rounded-lg bg-white/10 text-[#FDE68A] border border-white/15">
              نسخه فرانت‌اند نمونه — بدون داده‌های شخصی واقعی
            </p>
          </div>

          {/* Column 2: School Links */}
          <div>
            <h2 className="text-base font-bold text-white mb-4">معرفی مدرسه</h2>
            <ul className="space-y-2 text-sm text-[#DCECF9]">
              <li>
                <Link href="/about" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  درباره دبستان آفتاب
                </Link>
              </li>
              <li>
                <Link href="/programs" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  برنامه‌ها و پایه‌های تحصیلی
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  امکانات و فضاهای آموزشی
                </Link>
              </li>
              <li>
                <Link href="/staff" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  کادر آموزشی و مدیریتی
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  پرسش‌های پرتکرار (FAQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Family Services */}
          <div>
            <h2 className="text-base font-bold text-white mb-4">خدمات خانواده‌ها</h2>
            <ul className="space-y-2 text-sm text-[#DCECF9]">
              <li>
                <Link href="/admissions" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  راهنمای ثبت‌نام و پیش‌ثبت‌نام
                </Link>
              </li>
              <li>
                <Link href="/admissions/tracking" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  پیگیری درخواست ثبت‌نام
                </Link>
              </li>
              <li>
                <Link href="/calendar" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  تقویم آموزشی و رویدادها
                </Link>
              </li>
              <li>
                <Link href="/news" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  اخبار و اطلاعیه‌ها
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="inline-flex items-center min-h-[36px] hover:text-brand-yellow transition-colors">
                  گالری تصاویر
                </Link>
              </li>
              <li>
                <Link href="/parents/login" className="inline-flex items-center min-h-[36px] text-brand-yellow font-semibold hover:underline">
                  ورود به پنل والدین
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Placeholders */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-white mb-4">راه‌های ارتباطی (نمونه)</h2>
            <div className="flex items-start gap-2.5 text-sm text-[#DCECF9]">
              <MapPin className="w-4 h-4 text-brand-yellow shrink-0 mt-1" aria-hidden="true" />
              <span>{SCHOOL_INFO.addressPlaceholder}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#DCECF9]">
              <Phone className="w-4 h-4 text-brand-yellow shrink-0 mt-1" aria-hidden="true" />
              <span>{SCHOOL_INFO.phonePlaceholder}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#DCECF9]">
              <Clock className="w-4 h-4 text-brand-yellow shrink-0 mt-1" aria-hidden="true" />
              <span>{SCHOOL_INFO.officeHoursPlaceholder}</span>
            </div>
            <div className="flex items-start gap-2.5 text-sm text-[#DCECF9]">
              <Mail className="w-4 h-4 text-brand-yellow shrink-0 mt-1" aria-hidden="true" />
              <span dir="ltr" className="text-start break-all">
                {SCHOOL_INFO.emailPlaceholder}
              </span>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
                <span>فرم تماس و درخواست بازدید</span>
              </Link>
              <Link
                href="/contact#official-channels"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
                <span>شبکه‌های اجتماعی (نمونه)</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#CBE7FB]">
          <p>© ۱۴۰۵ دبستان غیردولتی پسرانه آفتاب — ارومیه. تمامی حقوق پس از انتشار رسمی محفوظ است.</p>
          <p>طراحی و پیاده‌سازی وب‌سایت چندصفحه‌ای (فاز فرانت‌اند)</p>
        </div>
      </div>

      {/* Subtle Urmia-inspired skyline silhouette */}
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-full h-10 sm:h-12 opacity-15 pointer-events-none select-none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 80V55L120 35L240 58L380 28L510 55H650V32H690V55H760V20H788V55H860V36H910V55L1060 26L1210 52L1340 30L1440 48V80H0Z"
          fill="#2F8FCC"
        />
      </svg>
    </footer>
  );
}
