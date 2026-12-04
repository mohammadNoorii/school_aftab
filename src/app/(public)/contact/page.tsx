import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Clock, Mail, Share2, Map } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Alert, Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { ContactFormPanel } from "@/components/contact/ContactFormPanel";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "تماس با دبستان آفتاب",
  description:
    "صفحه مستقل تماس با دبستان غیردولتی پسرانه آفتاب در ارومیه: اطلاعات تماس، ساعات پاسخگویی، فرم پیام و درخواست بازدید حضوری.",
  alternates: { canonical: "/contact" },
};

const CONTACT_CARDS = [
  {
    title: "نشانی مدرسه (ارومیه)",
    value: SCHOOL_INFO.addressPlaceholder,
    Icon: MapPin,
  },
  {
    title: "تلفن دفتر پذیرش",
    value: SCHOOL_INFO.phonePlaceholder,
    Icon: Phone,
  },
  {
    title: "ساعات پاسخگویی",
    value: SCHOOL_INFO.officeHoursPlaceholder,
    Icon: Clock,
  },
  {
    title: "ایمیل رسمی (نمونه)",
    value: SCHOOL_INFO.emailPlaceholder,
    Icon: Mail,
    ltr: true,
  },
];

export default function ContactPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="تماس با دبستان آفتاب"
        description="برای هماهنگی بازدید حضوری، پرسش درباره ثبت‌نام یا ارتباط با دفتر مدرسه در ارومیه از فرم زیر یا اطلاعات تماس استفاده کنید."
        breadcrumbs={[{ label: "تماس با ما" }]}
        badge="اطلاعات تماس تا تایید مدرسه به‌صورت Placeholder است"
        actions={
          <LinkButton href="/admissions" variant="primary" size="sm">
            شروع ثبت‌نام آنلاین
          </LinkButton>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        {/* Contact Info Cards */}
        <section aria-label="اطلاعات تماس مدرسه" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTACT_CARDS.map(({ title, value, Icon, ltr }) => (
            <Card key={title} className="p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <StatusBadge tone="demo">Placeholder</StatusBadge>
              </div>
              <h2 className="text-sm font-bold text-navy">{title}</h2>
              <p
                dir={ltr ? "ltr" : undefined}
                className={`text-sm text-[#4F6374] leading-relaxed ${ltr ? "text-start break-all" : ""}`}
              >
                {value}
              </p>
            </Card>
          ))}
        </section>

        {/* Form + Map Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactFormPanel />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
                  <h2 className="text-lg font-bold text-navy">موقعیت مدرسه روی نقشه (ارومیه)</h2>
                </div>
                <StatusBadge tone="demo">Placeholder</StatusBadge>
              </div>

              <div className="aspect-[16/10] rounded-2xl border-2 border-dashed border-line-strong bg-surface-bg flex flex-col items-center justify-center text-center p-5 space-y-2">
                <MapPin className="w-8 h-8 text-[#1F75AD]" aria-hidden="true" />
                <p className="text-sm font-bold text-navy">جایگاه نقشه ارومیه</p>
                <p className="text-xs text-[#4F6374] leading-relaxed max-w-xs">
                  برای جلوگیری از درج مختصات جعلی، نقشه تعاملی دقیق پس از دریافت نشانی قطعی از مدیریت دبستان فعال می‌شود.
                </p>
              </div>

              <Alert tone="info" title="دعوت به بازدید حضوری">
                پس از اعلام نشانی و ساعات رسمی، خانواده‌ها می‌توانند با هماهنگی قبلی از کلاس‌ها، کتابخانه و حیاط مدرسه بازدید کنند.
              </Alert>
            </Card>

            <Card id="official-channels" className="p-6 space-y-3 scroll-mt-28">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-[#1F75AD]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-navy">کانال‌های ارتباط رسمی (نمونه)</h2>
              </div>
              <p className="text-sm text-[#4F6374] leading-relaxed">
                لینک کانال‌های پیام‌رسان ایرانی و صفحه رسمی مدرسه پس از تایید مدیر در این بخش قرار می‌گیرد تا خانواده‌ها اطلاعیه‌ها را مستقیماً دنبال کنند.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1.5 rounded-xl bg-surface-bg border border-line text-xs font-semibold text-navy">
                  کانال اطلاع‌رسانی ایتا/بله (در انتظار لینک رسمی)
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-surface-bg border border-line text-xs font-semibold text-navy">
                  سامانه پیامکی مدرسه (پس از اتصال)
                </span>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
