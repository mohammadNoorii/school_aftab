import React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Alert, Card, LinkButton } from "@/components/ui/Primitives";
import { StaffDirectory } from "@/components/staff/StaffDirectory";

export const metadata: Metadata = {
  title: "کادر آموزشی و مدیریتی",
  description:
    "ساختار معرفی مدیر، معاونان، مشاوره، آموزگاران و کادر اجرایی دبستان پسرانه آفتاب ارومیه با حفظ حریم شخصی همکاران.",
  alternates: { canonical: "/staff" },
};

export default function StaffPage() {
  return (
    <div className="bg-surface-bg pb-16">
      <PageHero
        title="کادر آموزشی و مدیریتی"
        description="معرفی نقش‌های آموزشی، تربیتی و اجرایی دبستان پسرانه آفتاب. تا دریافت اطلاعات تاییدشده از مدرسه، اسامی و مشخصات به‌صورت جایگاه نمونه (Placeholder) نمایش داده می‌شوند."
        breadcrumbs={[{ label: "کادر آموزشی" }]}
        badge="حفظ حریم شخصی و پرهیز از سوابق ساختگی"
        actions={
          <LinkButton href="/contact" variant="secondary" size="sm">
            تماس با دفتر مدرسه
          </LinkButton>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        <Alert tone="info" title="سیاست معرفی همکاران">
          به احترام شفافیت، هیچ نام، مدرک تحصیلی یا سابقه فرضی برای همکاران ساخته نشده است. پس از تایید رسمی، پروفایل کامل هر عضو (و در فاز توسعه آتی، صفحه اختصاصی برای معرفی سوابق هر آموزگار) قابل فعال‌سازی است و تمامی ارتباط‌ها تنها از مسیر رسمی مدرسه انجام می‌شود.
        </Alert>

        <StaffDirectory />

        <Card className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-navy">ارتباط با دفتر یا آموزگاران</h2>
            <p className="text-sm text-[#4F6374]">
              والدین گرامی می‌توانند از طریق پنل والدین یا تماس با دفتر مدرسه وقت گفت‌وگو هماهنگ کنند.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/parents/login" variant="secondary" size="sm">
              ورود به پنل والدین
            </LinkButton>
            <LinkButton href="/contact" variant="primary" size="sm">
              تماس با مدرسه
            </LinkButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
