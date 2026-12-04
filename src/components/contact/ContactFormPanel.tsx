"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { Alert, Button, Card } from "@/components/ui/Primitives";
import { CheckboxField, SelectInput, TextInput, TextareaInput } from "@/components/ui/FormField";
import { toPersianDigits } from "@/lib/jalali";

const MAX_MESSAGE_LENGTH = 500;

const SUBJECT_OPTIONS = [
  { value: "درخواست بازدید حضوری", label: "درخواست بازدید حضوری از مدرسه" },
  { value: "سوال درباره ثبت‌نام و مدارک", label: "پرسش درباره ثبت‌نام و پایه‌ها" },
  { value: "ارتباط با دفتر مدیریت", label: "ارتباط با دفتر مدیریت / معاونت" },
  { value: "پیشنهاد یا موضوع عمومی", label: "پیشنهاد یا موضوع عمومی" },
];

export function ContactFormPanel() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
    }
    if (!/^09\d{9}$/.test(phone.trim())) {
      nextErrors.phone = "شماره تماس باید ۱۱ رقم و با 09 شروع شود (مثال آزمایشی: 09000000000).";
    }
    if (!subject) {
      nextErrors.subject = "لطفاً موضوع پیام را انتخاب کنید.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "متن پیام باید حداقل ۱۰ کاراکتر باشد.";
    } else if (message.length > MAX_MESSAGE_LENGTH) {
      nextErrors.message = `حداکثر طول پیام ${toPersianDigits(MAX_MESSAGE_LENGTH)} کاراکتر است.`;
    }
    if (!consent) {
      nextErrors.consent = "تایید رضایت استفاده از اطلاعات تماس برای پاسخ‌گویی الزامی است.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 550);
  };

  if (sent) {
    return (
      <Card className="p-6 sm:p-8 space-y-4 border-[#86EFAC] bg-[#F0FDF4]/60">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-7 h-7 text-[#14532D] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-navy">پیام شما در حالت نمایشی ثبت شد</h2>
            <p className="text-sm text-[#14532D] leading-relaxed">
              سپاسگزاریم. در نسخه متصل به بک‌اند، این پیام برای دفتر دبستان آفتاب ارسال و زمان بازدید با شما هماهنگ می‌شود.
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setName("");
            setPhone("");
            setSubject("");
            setMessage("");
            setConsent(false);
            setSent(false);
          }}
        >
          ارسال پیام جدید
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8 space-y-5">
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-navy">ارسال پیام و درخواست بازدید</h2>
        <p className="text-sm text-[#4F6374]">
          این فرم نسخه نمایشی سمت کاربر است و پیامی به سرویس خارجی ارسال نمی‌کند.
        </p>
      </div>

      {Object.keys(errors).length > 0 && (
        <Alert tone="error" title="لطفاً موارد مشخص‌شده در فرم را بررسی کنید">
          برخی فیلدهای الزامی هنوز تکمیل نشده‌اند یا قالب درستی ندارند.
        </Alert>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextInput
            id="contact-name"
            label="نام و نام خانوادگی"
            placeholder="مثال: ولی دانش‌آموز"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((p) => ({ ...p, name: "" }));
            }}
            error={errors.name || undefined}
            required
          />
          <TextInput
            id="contact-phone"
            label="شماره تماس (نمونه ۱۱ رقمی)"
            placeholder="09000000000"
            dir="ltr"
            inputMode="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setErrors((p) => ({ ...p, phone: "" }));
            }}
            error={errors.phone || undefined}
            required
          />
        </div>

        <SelectInput
          id="contact-subject"
          label="موضوع پیام"
          placeholder="انتخاب موضوع..."
          options={SUBJECT_OPTIONS}
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            setErrors((p) => ({ ...p, subject: "" }));
          }}
          error={errors.subject || undefined}
          required
        />

        <div>
          <TextareaInput
            id="contact-message"
            label="متن پیام"
            placeholder="پیام یا زمان پیشنهادی برای بازدید از دبستان آفتاب را بنویسید..."
            value={message}
            maxLength={MAX_MESSAGE_LENGTH}
            onChange={(e) => {
              setMessage(e.target.value);
              setErrors((p) => ({ ...p, message: "" }));
            }}
            error={errors.message || undefined}
            required
          />
          <p className="text-xs text-[#4F6374] mt-1 text-end">
            {toPersianDigits(message.length)} / {toPersianDigits(MAX_MESSAGE_LENGTH)} کاراکتر
          </p>
        </div>

        <CheckboxField
          id="contact-consent"
          label="رضایت دارم از شماره تماس واردشده صرفاً جهت پاسخ‌گویی به این پیام (پس از راه‌اندازی سامانه مدرسه) استفاده شود."
          checked={consent}
          onChange={(c) => {
            setConsent(c);
            setErrors((p) => ({ ...p, consent: "" }));
          }}
          error={errors.consent || undefined}
          required
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={submitting}
          aria-busy={submitting}
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>در حال ثبت نمایشی...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>ارسال پیام (نمایشی)</span>
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
