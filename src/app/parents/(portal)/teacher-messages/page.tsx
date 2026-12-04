import React from "react";
import type { Metadata } from "next";
import { Card } from "@/components/ui/Primitives";
import { TeacherMessagingApp } from "@/components/parents/TeacherMessagingApp";

export const metadata: Metadata = {
  title: "ارتباط با معلم (نمایشی)",
  description:
    "رابط پیام‌رسانی نمایشی برای گفت‌وگو با آموزگاران و بخش امور تربیتی در پنل والدین دبستان پسرانه آفتاب ارومیه.",
  alternates: { canonical: "/parents/teacher-messages" },
};

export default function TeacherMessagesPage() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h1 className="text-xl sm:text-2xl font-bold text-navy">ارتباط با معلم و مدرسه</h1>
        <p className="text-sm text-[#4F6374] mt-1">
          پیام‌رسان نمایشی با تفکیک موضوعات آموزشی و پرورشی
        </p>
      </Card>

      <TeacherMessagingApp />
    </div>
  );
}
