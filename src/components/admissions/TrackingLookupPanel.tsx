"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Clock,
  FileWarning,
  BadgeCheck,
  CheckCircle2,
  AlertCircle,
  SearchX,
  Check,
  Loader2,
} from "lucide-react";
import {
  AdmissionTrackingRecord,
  MOCK_TRACKING_RECORDS,
  TrackingStatus,
} from "@/data/schoolData";
import { Alert, Button, Card, EmptyState, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { TextInput } from "@/components/ui/FormField";

type LookupOutcome =
  | { kind: "idle" }
  | { kind: "invalid_format"; message: string }
  | { kind: "not_found"; code: string }
  | { kind: "found"; record: AdmissionTrackingRecord };

const STATUS_META: Record<
  TrackingStatus,
  { tone: "warning" | "error" | "info" | "success"; Icon: typeof Clock }
> = {
  pending_review: { tone: "info", Icon: Clock },
  needs_documents: { tone: "warning", Icon: FileWarning },
  initial_approved: { tone: "info", Icon: BadgeCheck },
  completed: { tone: "success", Icon: CheckCircle2 },
};

export function TrackingLookupPanel() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [phoneLast4, setPhoneLast4] = useState("");
  const [codeError, setCodeError] = useState<string | undefined>();
  const [phoneError, setPhoneError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState<LookupOutcome>({ kind: "idle" });

  useEffect(() => {
    const initialCode = searchParams.get("code");
    if (initialCode) {
      setCode(initialCode);
      const matched = MOCK_TRACKING_RECORDS.find(
        (r) => r.code.toLowerCase() === initialCode.trim().toLowerCase()
      );
      if (matched) {
        setPhoneLast4(matched.parentPhoneLast4);
        setOutcome({ kind: "found", record: matched });
      }
    }
  }, [searchParams]);

  const runSearch = (targetCode: string, targetLast4: string) => {
    const cleanCode = targetCode.trim().toUpperCase();
    const cleanLast4 = targetLast4.trim();
    setCodeError(undefined);
    setPhoneError(undefined);

    if (!/^AFT-\d{4}-\d{3}$/.test(cleanCode)) {
      setCodeError("فرمت کد پیگیری نمونه معتبر نیست (الگوی صحیح: AFT-1405-101).");
      setOutcome({
        kind: "invalid_format",
        message: "کد واردشده با الگوی استاندارد نمونه (AFT-1405-101) مطابقت ندارد.",
      });
      return;
    }

    if (!/^\d{4}$/.test(cleanLast4)) {
      setPhoneError("لطفاً ۴ رقم پایانی شماره همراه را به انگلیسی وارد کنید (مثال: 1234).");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const match = MOCK_TRACKING_RECORDS.find(
        (r) => r.code === cleanCode && r.parentPhoneLast4 === cleanLast4
      );
      if (match) {
        setOutcome({ kind: "found", record: match });
      } else {
        setOutcome({ kind: "not_found", code: cleanCode });
      }
      setLoading(false);
    }, 350);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(code, phoneLast4);
  };

  return (
    <div className="space-y-8">
      <Alert tone="warning" title="داده نمایشی بدون اتصال به بک‌اند">
        این بخش صرفاً رفتار و حالت‌های مختلف پیگیری ثبت‌نام را نمایش می‌دهد. استعلام واقعی پرونده دانش‌آموز مستلزم اتصال امن به سامانه پذیرش مدرسه است.
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Card */}
        <Card className="lg:col-span-5 p-6 space-y-5">
          <h2 className="text-lg font-bold text-navy">استعلام وضعیت درخواست (نمونه)</h2>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <TextInput
              id="tracking-code"
              label="کد پیگیری"
              placeholder="AFT-1405-101"
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              error={codeError}
              hint="الگوی کدهای آزمایشی: AFT-1405-101 تا 104"
              required
            />
            <TextInput
              id="tracking-phone-last4"
              label="۴ رقم پایانی شماره موبایل سرپرست"
              placeholder="1234"
              dir="ltr"
              maxLength={4}
              inputMode="numeric"
              value={phoneLast4}
              onChange={(e) => setPhoneLast4(e.target.value)}
              error={phoneError}
              required
            />
            <Button type="submit" variant="primary" className="w-full" disabled={loading} aria-busy={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>در حال استعلام نمایشی...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>بررسی وضعیت درخواست</span>
                </>
              )}
            </Button>
          </form>

          {/* Quick Demo Preset Buttons */}
          <div className="pt-4 border-t border-line space-y-2.5">
            <p className="text-xs font-bold text-navy">آزمایش سریع تمام وضعیت‌های نمایشی:</p>
            <div className="flex flex-wrap gap-2">
              {MOCK_TRACKING_RECORDS.map((rec) => (
                <button
                  key={rec.code}
                  type="button"
                  onClick={() => {
                    setCode(rec.code);
                    setPhoneLast4(rec.parentPhoneLast4);
                    runSearch(rec.code, rec.parentPhoneLast4);
                  }}
                  className="min-h-[38px] px-3 py-1 rounded-lg bg-surface-bg border border-line-strong hover:bg-brand-blue-soft text-xs font-semibold text-navy"
                >
                  {rec.statusLabel}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setCode("AFT-1405-999");
                  setPhoneLast4("0000");
                  runSearch("AFT-1405-999", "0000");
                }}
                className="min-h-[38px] px-3 py-1 rounded-lg bg-surface-bg border border-line-strong hover:bg-[#FEE2E2]/40 text-xs font-semibold text-[#991B1B]"
              >
                یافت نشد
              </button>
              <button
                type="button"
                onClick={() => {
                  setCode("INVALID");
                  setPhoneLast4("1234");
                  runSearch("INVALID", "1234");
                }}
                className="min-h-[38px] px-3 py-1 rounded-lg bg-surface-bg border border-line-strong hover:bg-[#FEE2E2]/40 text-xs font-semibold text-[#991B1B]"
              >
                کد نامعتبر
              </button>
            </div>
          </div>
        </Card>

        {/* Result Area */}
        <div className="lg:col-span-7 space-y-5">
          {outcome.kind === "idle" && (
            <Card className="p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-navy">راهنمای پیدا کردن کد پیگیری</h2>
              <p className="text-sm text-[#4F6374] leading-relaxed">
                پس از ثبت فرم پیش‌ثبت‌نام، یک کد پیگیری در صفحه تأیید نمایش داده می‌شود. برای تست وضعیت‌های مختلف می‌توانید یکی از دکمه‌های نمونه در ستون کناری را انتخاب کنید.
              </p>
              <div className="p-4 rounded-xl bg-surface-bg border border-line text-xs text-ink space-y-1.5">
                <p><strong>AFT-1405-101</strong> (۴ رقم: <span dir="ltr">1234</span>) ← در انتظار بررسی</p>
                <p><strong>AFT-1405-102</strong> (۴ رقم: <span dir="ltr">5678</span>) ← نیازمند تکمیل مدارک</p>
                <p><strong>AFT-1405-103</strong> (۴ رقم: <span dir="ltr">9012</span>) ← تأیید اولیه</p>
                <p><strong>AFT-1405-104</strong> (۴ رقم: <span dir="ltr">3456</span>) ← تکمیل‌شده</p>
              </div>
            </Card>
          )}

          {outcome.kind === "invalid_format" && (
            <Alert tone="error" title="کد پیگیری نامعتبر است">
              <p>{outcome.message}</p>
            </Alert>
          )}

          {outcome.kind === "not_found" && (
            <EmptyState
              icon={<SearchX className="w-7 h-7" />}
              title="درخواستی با این مشخصات یافت نشد"
              description={`برای کد ${outcome.code} و ۴ رقم واردشده، رکوردی در داده‌های نمایشی پیدا نشد. درستی کد را بررسی کنید یا درخواست جدیدی ثبت نمایید.`}
              action={
                <LinkButton href="/admissions" variant="primary" size="sm">
                  ثبت درخواست جدید (نمایشی)
                </LinkButton>
              }
            />
          )}

          {outcome.kind === "found" && (() => {
            const { record } = outcome;
            const meta = STATUS_META[record.status];
            const StatusIcon = meta.Icon;
            return (
              <Card className="p-6 sm:p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                  <div>
                    <p className="text-xs text-[#4F6374]">کد پیگیری نمونه</p>
                    <p dir="ltr" className="text-lg font-bold text-navy text-start">
                      {record.code}
                    </p>
                  </div>
                  <StatusBadge
                    tone={meta.tone}
                    icon={<StatusIcon className="w-4 h-4" aria-hidden="true" />}
                  >
                    {record.statusLabel}
                  </StatusBadge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#4F6374]">نام نمایشی دانش‌آموز</p>
                    <p className="font-bold text-navy mt-0.5">{record.studentAlias}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4F6374]">پایه تحصیلی</p>
                    <p className="font-bold text-navy mt-0.5">{record.grade}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4F6374]">آخرین بروزرسانی</p>
                    <p className="font-bold text-navy mt-0.5">{record.updatedJalali}</p>
                  </div>
                </div>

                <Alert tone={meta.tone} title="توضیح وضعیت فعلی">
                  {record.note}
                </Alert>

                <div className="space-y-2.5">
                  <p className="text-sm font-bold text-navy">مراحل پرونده:</p>
                  <ul className="space-y-2">
                    {record.checklist.map((stepItem) => (
                      <li
                        key={stepItem.label}
                        className="flex items-center gap-2.5 text-sm text-ink"
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            stepItem.done
                              ? "bg-[#DCFCE7] text-[#14532D]"
                              : "bg-surface-subtle text-[#5E7182] border border-line-strong"
                          }`}
                        >
                          {stepItem.done ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <span className={stepItem.done ? "font-semibold text-navy" : "text-[#4F6374]"}>
                          {stepItem.label} — {stepItem.done ? "انجام‌شده" : "در انتظار"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
