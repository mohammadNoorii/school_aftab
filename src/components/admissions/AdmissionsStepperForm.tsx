"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { Alert, Button, Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { CheckboxField, RadioGroupField, SelectInput, TextInput, TextareaInput } from "@/components/ui/FormField";
import { toPersianDigits } from "@/lib/jalali";

const STEPS = [
  { id: 1, title: "مشخصات دانش‌آموز", short: "دانش‌آموز" },
  { id: 2, title: "اطلاعات سرپرست", short: "سرپرست" },
  { id: 3, title: "انتخاب و تایید", short: "انتخاب‌ها" },
  { id: 4, title: "مرور و ارسال", short: "بازبینی" },
];

const GRADE_OPTIONS = [
  { value: "پایه اول ابتدایی (ظرفیت نیازمند تایید)", label: "پایه اول ابتدایی (ظرفیت نیازمند تایید مدرسه)" },
  { value: "پایه دوم ابتدایی (ظرفیت نیازمند تایید)", label: "پایه دوم ابتدایی (ظرفیت نیازمند تایید مدرسه)" },
  { value: "پایه سوم ابتدایی (ظرفیت نیازمند تایید)", label: "پایه سوم ابتدایی (ظرفیت نیازمند تایید مدرسه)" },
  { value: "پایه چهارم ابتدایی (ظرفیت نیازمند تایید)", label: "پایه چهارم ابتدایی (ظرفیت نیازمند تایید مدرسه)" },
  { value: "پایه پنجم ابتدایی (ظرفیت نیازمند تایید)", label: "پایه پنجم ابتدایی (ظرفیت نیازمند تایید مدرسه)" },
  { value: "پایه ششم ابتدایی (ظرفیت نیازمند تایید)", label: "پایه ششم ابتدایی (ظرفیت نیازمند تایید مدرسه)" },
];

interface FormState {
  studentName: string;
  birthYear: string;
  grade: string;
  parentName: string;
  parentPhone: string;
  contactChannel: string;
  visitPreference: string;
  notes: string;
  acknowledgeDemo: boolean;
}

const INITIAL_STATE: FormState = {
  studentName: "",
  birthYear: "",
  grade: "",
  parentName: "",
  parentPhone: "",
  contactChannel: "phone",
  visitPreference: "morning",
  notes: "",
  acknowledgeDemo: false,
};

export function AdmissionsStepperForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [demoCode, setDemoCode] = useState<string | null>(null);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (targetStep === 1) {
      if (form.studentName.trim().length < 2) {
        nextErrors.studentName = "لطفاً نام یا عنوان نمایشی دانش‌آموز را وارد کنید (حداقل ۲ حرف).";
      }
      if (!form.grade) {
        nextErrors.grade = "انتخاب پایه موردنظر الزامی است.";
      }
      if (form.birthYear.trim() && !/^(13[89]\d|140[0-3])$/.test(form.birthYear.trim())) {
        nextErrors.birthYear = "سال تولد شمسی را به عدد ۴ رقمی وارد کنید (مثال: 1397).";
      }
    }
    if (targetStep === 2) {
      if (form.parentName.trim().length < 2) {
        nextErrors.parentName = "لطفاً نام والد یا سرپرست را وارد کنید.";
      }
      if (!/^09\d{9}$/.test(form.parentPhone.trim())) {
        nextErrors.parentPhone = "شماره همراه نمایشی باید ۱۱ رقم باشد و با 09 شروع شود.";
      }
    }
    if (targetStep === 3) {
      if (!form.acknowledgeDemo) {
        nextErrors.acknowledgeDemo = "لطفاً تیک آگاهی از نمایشی بودن فرم را فعال کنید.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handlePrev = () => {
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;
    setSubmitting(true);
    setTimeout(() => {
      const randomDigits = Math.floor(100 + Math.random() * 900);
      setDemoCode(`DEMO-AFT-1405-${randomDigits}`);
      setSubmitting(false);
    }, 650);
  };

  if (demoCode) {
    return (
      <Card className="p-6 sm:p-8 space-y-5 border-[#86EFAC] bg-[#F0FDF4]/60">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <StatusBadge tone="demo">کد پیگیری نمایشی (DEMO)</StatusBadge>
            <h3 className="text-xl font-bold text-navy pt-1">
              پیش‌نویس درخواست شما در نمای آزمایشی ثبت شد
            </h3>
            <p className="text-sm text-[#14532D]">
              توجه: هیچ اطلاعاتی به سرور ارسال یا در پایگاه داده واقعی ذخیره نشده است. برای ثبت واقعی، اتصال به سامانه بک‌اند مدرسه لازم است.
            </p>
          </div>
        </div>

        <div className="bg-white border border-line rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#4F6374]">کد پیگیری نمایشی شما</p>
            <p dir="ltr" className="text-xl font-bold text-navy tracking-wider mt-0.5 text-start">
              {demoCode}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <LinkButton href="/admissions/tracking?code=AFT-1405-101" variant="navy" size="sm">
              تست صفحه پیگیری با کد نمونه
            </LinkButton>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setDemoCode(null);
                setForm(INITIAL_STATE);
                setStep(1);
              }}
            >
              ثبت فرم آزمایشی جدید
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-5 sm:p-8 space-y-6">
      <Alert tone="warning" title="هشدار حریم خصوصی و نسخه نمایشی">
        در این نسخه آزمایشی لطفاً از وارد کردن کد ملی، اطلاعات حساس یا مشخصات واقعی کودک خودداری کنید؛ داده‌ها تنها در همین نشست مرورگر نگهداری می‌شوند.
      </Alert>

      {/* Stepper Header */}
      <nav aria-label="مراحل فرم پیش‌ثبت‌نام">
        <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {STEPS.map((item) => {
            const done = step > item.id;
            const current = step === item.id;
            return (
              <li
                key={item.id}
                aria-current={current ? "step" : undefined}
                className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs sm:text-sm font-semibold ${
                  current
                    ? "bg-navy text-white border-navy"
                    : done
                    ? "bg-[#F0FDF4] text-[#14532D] border-[#86EFAC]"
                    : "bg-surface-bg text-[#4F6374] border-line"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                    current
                      ? "bg-brand-yellow text-navy font-bold"
                      : done
                      ? "bg-[#14532D] text-white"
                      : "bg-white border border-line-strong text-navy"
                  }`}
                >
                  {done ? <Check className="w-4 h-4" aria-hidden="true" /> : toPersianDigits(item.id)}
                </span>
                <span className="leading-snug">{item.title}</span>
              </li>
            );
          })}
        </ol>
      </nav>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-navy">مرحله ۱: اطلاعات پایه دانش‌آموز (نمایشی)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput
                id="student-name"
                label="نام و نام خانوادگی دانش‌آموز (یا نام آزمایشی)"
                placeholder="مثال: دانش‌آموز نمونه"
                value={form.studentName}
                onChange={(e) => updateField("studentName", e.target.value)}
                error={errors.studentName}
                required
              />
              <TextInput
                id="student-birth-year"
                label="سال تولد شمسی (اختیاری)"
                placeholder="مثال: 1397"
                dir="ltr"
                value={form.birthYear}
                onChange={(e) => updateField("birthYear", e.target.value)}
                error={errors.birthYear}
                hint="فقط عدد ۴ رقمی، برای بررسی تناسب پایه"
              />
            </div>
            <SelectInput
              id="student-grade"
              label="پایه تحصیلی موردنظر (نمونه)"
              placeholder="انتخاب پایه تحصیلی..."
              options={GRADE_OPTIONS}
              value={form.grade}
              onChange={(e) => updateField("grade", e.target.value)}
              error={errors.grade}
              required
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-navy">مرحله ۲: مشخصات والد یا سرپرست</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TextInput
                id="parent-name"
                label="نام والد / سرپرست"
                placeholder="مثال: ولی دانش‌آموز نمونه"
                value={form.parentName}
                onChange={(e) => updateField("parentName", e.target.value)}
                error={errors.parentName}
                required
              />
              <TextInput
                id="parent-phone"
                label="شماره تماس (نمونه ۱۱ رقمی)"
                placeholder="09000000000"
                dir="ltr"
                inputMode="tel"
                value={form.parentPhone}
                onChange={(e) => updateField("parentPhone", e.target.value)}
                error={errors.parentPhone}
                hint="شماره فرضی با 09 جهت تست اعتبارسنجی"
                required
              />
            </div>
            <RadioGroupField
              name="contact-channel"
              legend="روش ترجیحی برای هماهنگی بازدید"
              value={form.contactChannel}
              onChange={(val) => updateField("contactChannel", val)}
              options={[
                { value: "phone", label: "تماس تلفنی از دفتر مدرسه", description: "در ساعات پاسخگویی اداری" },
                { value: "visit", label: "هماهنگی مراجعه حضوری", description: "بازدید از مدرسه در ارومیه" },
              ]}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-navy">مرحله ۳: زمان‌بندی و تایید نهایی</h3>
            <RadioGroupField
              name="visit-pref"
              legend="بازه پیشنهادی برای گفت‌وگو و بازدید"
              value={form.visitPreference}
              onChange={(val) => updateField("visitPreference", val)}
              options={[
                { value: "morning", label: "نوبت صبح", description: "ساعت دقیق پس از تماس دفتر" },
                { value: "noon", label: "نوبت میانی روز", description: "مطابق برنامه پذیرش مدرسه" },
              ]}
            />
            <TextareaInput
              id="admission-notes"
              label="توضیحات یا پرسش تکمیلی (اختیاری)"
              placeholder="در صورت نیاز به راهنمایی درباره پایه یا سرویس ایاب‌وذهاب بنویسید..."
              value={form.notes}
              onChange={(e) => updateField("notes", e.target.value)}
            />
            <CheckboxField
              id="acknowledge-demo"
              label="آگاه هستم که این فرم یک پیش‌نمای آزمایشی فرانت‌اند است و ثبت‌نام رسمی تنها پس از بررسی مدارک و اتصال به سامانه مدرسه انجام می‌شود."
              checked={form.acknowledgeDemo}
              onChange={(checked) => updateField("acknowledgeDemo", checked)}
              error={errors.acknowledgeDemo}
              required
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-navy">مرحله ۴: خلاصه اطلاعات پیش از ارسال نمایشی</h3>
            <div className="bg-surface-bg border border-line rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#4F6374]">دانش‌آموز (نمونه)</p>
                <p className="font-bold text-navy mt-0.5">{form.studentName}</p>
              </div>
              <div>
                <p className="text-xs text-[#4F6374]">پایه انتخابی</p>
                <p className="font-bold text-navy mt-0.5">{form.grade}</p>
              </div>
              <div>
                <p className="text-xs text-[#4F6374]">والد / سرپرست</p>
                <p className="font-bold text-navy mt-0.5">{form.parentName}</p>
              </div>
              <div>
                <p className="text-xs text-[#4F6374]">شماره تماس آزمایشی</p>
                <p dir="ltr" className="font-bold text-navy mt-0.5 text-start">
                  {form.parentPhone}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4F6374]">شیوه ارتباط ترجیحی</p>
                <p className="font-bold text-navy mt-0.5">
                  {form.contactChannel === "phone" ? "تماس تلفنی" : "مراجعه حضوری"}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#4F6374]">بازه پیشنهادی</p>
                <p className="font-bold text-navy mt-0.5">
                  {form.visitPreference === "morning" ? "نوبت صبح" : "نوبت میانی روز"}
                </p>
              </div>
              {form.notes.trim() && (
                <div className="sm:col-span-2">
                  <p className="text-xs text-[#4F6374]">توضیحات</p>
                  <p className="text-ink mt-0.5">{form.notes}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
          {step > 1 ? (
            <Button type="button" variant="secondary" onClick={handlePrev} disabled={submitting}>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <span>مرحله قبل</span>
            </Button>
          ) : (
            <Link
              href="/admissions/tracking"
              className="text-sm font-semibold text-[#1F75AD] hover:underline min-h-[44px] inline-flex items-center"
            >
              قبلاً ثبت‌نام کرده‌اید؟ پیگیری وضعیت
            </Link>
          )}

          {step < 4 ? (
            <Button type="button" variant="primary" onClick={handleNext}>
              <span>مرحله بعد</span>
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" variant="primary" disabled={submitting} aria-busy={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>در حال ثبت نمایشی...</span>
                </>
              ) : (
                <span>ارسال درخواست (نمایشی)</span>
              )}
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
