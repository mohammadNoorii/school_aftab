"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  CreditCard,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { MOCK_TUITION_INSTALLMENTS, TuitionInstallment } from "@/data/schoolData";
import { Alert, Button, Card, StatusBadge } from "@/components/ui/Primitives";
import { Modal } from "@/components/ui/Interactive";

type SimState = "idle" | "pending" | "success" | "failure";

export function TuitionPaymentSimulator() {
  const [installments, setInstallments] = useState<TuitionInstallment[]>(MOCK_TUITION_INSTALLMENTS);
  const [selectedInstallment, setSelectedInstallment] = useState<TuitionInstallment | null>(null);
  const [simState, setSimState] = useState<SimState>("idle");
  const [simulatedResult, setSimulatedResult] = useState<"success" | "failure">("success");

  const startDemoPayment = (outcome: "success" | "failure") => {
    if (!selectedInstallment) return;
    setSimulatedResult(outcome);
    setSimState("pending");
    setTimeout(() => {
      if (outcome === "success") {
        setSimState("success");
        setInstallments((prev) =>
          prev.map((ins) =>
            ins.id === selectedInstallment.id
              ? {
                  ...ins,
                  status: "paid",
                  statusLabel: "پرداخت‌شده (تست نمایشی)",
                  receiptCodeDemo: `DEMO-RCPT-${Math.floor(1000 + Math.random() * 9000)}`,
                }
              : ins
          )
        );
      } else {
        setSimState("failure");
      }
    }, 900);
  };

  const resetDemo = () => {
    setInstallments(MOCK_TUITION_INSTALLMENTS);
    setSelectedInstallment(null);
    setSimState("idle");
  };

  return (
    <div className="space-y-6">
      <Alert tone="warning" title="شبیه‌سازی نمایشی شهریه — بدون درگاه بانکی و تعرفه واقعی">
        مبالغ و وضعیت اقساط این صفحه صرفاً برای نمایش طراحی پنل هستند. هیچ شماره کارت، رمز یا CVV در فرانت‌اند دریافت نمی‌شود و اتصال واقعی به درگاه بانکی، تایید تراکنش و صدور رسید معتبر نیازمند پیاده‌سازی بک‌اند است.
      </Alert>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 space-y-1.5">
          <p className="text-xs font-semibold text-[#4F6374]">وضعیت کل پرونده مالی (نمونه)</p>
          <p className="text-base font-bold text-navy">تعرفه مصوب پس از تایید مدرسه درج می‌شود</p>
        </Card>
        <Card className="p-5 space-y-1.5">
          <p className="text-xs font-semibold text-[#4F6374]">اقساط تسویه‌شده (نمونه)</p>
          <p className="text-lg font-bold text-[#14532D]">
            {installments.filter((i) => i.status === "paid").length} از {installments.length} قسط نمایشی
          </p>
        </Card>
        <Card className="p-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#4F6374]">بازنشانی وضعیت آزمایشی</p>
            <p className="text-xs text-ink mt-1">بازگشت اقساط به حالت اولیه</p>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={resetDemo}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>بازنشانی</span>
          </Button>
        </Card>
      </div>

      {/* Installments List (Responsive Cards for mobile + clear structured rows) */}
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-navy">ریز اقساط و سوابق پرداخت (نمایشی)</h2>
          <StatusBadge tone="demo">داده‌های نمونه</StatusBadge>
        </div>

        <div className="space-y-3">
          {installments.map((ins) => {
            const isPaid = ins.status === "paid";
            return (
              <div
                key={ins.id}
                className="p-4 rounded-2xl border border-line bg-surface-bg/60 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-navy">{ins.title}</h3>
                    <StatusBadge
                      tone={isPaid ? "success" : "warning"}
                      icon={
                        isPaid ? (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        )
                      }
                    >
                      {ins.statusLabel}
                    </StatusBadge>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs sm:text-sm text-[#4F6374]">
                    <span>سررسید شمسی: <strong className="text-navy">{ins.dueDateJalali}</strong></span>
                    <span>مبلغ: <strong className="text-navy">{ins.amountDemo}</strong></span>
                    {ins.receiptCodeDemo && (
                      <span>کد پیگیری نمایشی: <strong dir="ltr">{ins.receiptCodeDemo}</strong></span>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  {isPaid ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14532D] px-3 py-2 rounded-xl bg-[#DCFCE7]">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>ثبت‌شده در نمایش</span>
                    </span>
                  ) : (
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSelectedInstallment(ins);
                        setSimState("idle");
                      }}
                    >
                      <CreditCard className="w-4 h-4" aria-hidden="true" />
                      <span>شبیه‌سازی پرداخت</span>
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Demo Payment Flow Modal (Pending / Success / Failure) */}
      <Modal
        open={Boolean(selectedInstallment)}
        onClose={() => {
          if (simState !== "pending") {
            setSelectedInstallment(null);
            setSimState("idle");
          }
        }}
        title="شبیه‌سازی جریان پرداخت (بدون درگاه واقعی)"
      >
        {selectedInstallment && (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-surface-bg border border-line text-sm space-y-1">
              <p className="font-bold text-navy">{selectedInstallment.title}</p>
              <p className="text-xs text-[#4F6374]">سررسید: {selectedInstallment.dueDateJalali}</p>
              <p className="text-xs text-[#4F6374]">مبلغ: {selectedInstallment.amountDemo}</p>
            </div>

            {simState === "idle" && (
              <div className="space-y-4">
                <Alert tone="info" title="انتخاب نتیجه آزمایشی">
                  چون در این مرحله درگاه بانکی و اطلاعات کارت دریافت نمی‌شود، می‌توانید رفتار رابط کاربری را در دو حالت موفق و ناموفق آزمایش کنید:
                </Alert>
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => startDemoPayment("success")}
                  >
                    شبیه‌سازی پرداخت موفق
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => startDemoPayment("failure")}
                  >
                    شبیه‌سازی خطای پرداخت
                  </Button>
                </div>
              </div>
            )}

            {simState === "pending" && (
              <div className="py-6 text-center space-y-3">
                <Loader2 className="w-9 h-9 text-[#1F75AD] animate-spin mx-auto" aria-hidden="true" />
                <p className="font-bold text-navy">
                  در حال شبیه‌سازی وضعیت «در انتظار تایید ({simulatedResult === "success" ? "موفق" : "ناموفق"})»...
                </p>
                <p className="text-xs text-[#4F6374]">هیچ تراکنش بانکی واقعی در حال انجام نیست.</p>
              </div>
            )}

            {simState === "success" && (
              <div className="space-y-4">
                <Alert tone="success" title="پرداخت نمایشی با موفقیت شبیه‌سازی شد">
                  وضعیت این قسط در نمایش فعلی به «پرداخت‌شده (تست نمایشی)» تغییر یافت. صدور رسید رسمی نیازمند درگاه و بک‌اند مدرسه است.
                </Alert>
                <Button type="button" variant="navy" onClick={() => setSelectedInstallment(null)}>
                  بستن و بازگشت به فهرست اقساط
                </Button>
              </div>
            )}

            {simState === "failure" && (
              <div className="space-y-4">
                <Alert tone="error" title="خطای پرداخت نمایشی (Failure State)">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      درخواست پرداخت با خطای آزمایشی متوقف شد. در نسخه متصل به درگاه، امکان تلاش مجدد وجود دارد.
                    </span>
                  </div>
                </Alert>
                <div className="flex flex-wrap gap-2.5">
                  <Button type="button" variant="primary" size="sm" onClick={() => setSimState("idle")}>
                    تلاش مجدد آزمایشی
                  </Button>
                  <Button type="button" variant="secondary" size="sm" onClick={() => setSelectedInstallment(null)}>
                    بستن
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
