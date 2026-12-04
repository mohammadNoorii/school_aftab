"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, KeyRound, HelpCircle, Loader2 } from "lucide-react";
import { Alert, Button, Card, StatusBadge } from "@/components/ui/Primitives";
import { Tabs } from "@/components/ui/Interactive";
import { TextInput } from "@/components/ui/FormField";

export function ParentLoginPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<"password" | "otp">("password");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mobile, setMobile] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (username.trim().length < 3) {
      setError("لطفاً شناسه یا نام کاربری نمایشی را وارد کنید (حداقل ۳ کاراکتر).");
      return;
    }
    if (password.length < 4) {
      setError("لطفاً رمز عبور آزمایشی را وارد کنید (حداقل ۴ کاراکتر). هرگز رمز واقعی بانکی یا شخصی خود را وارد نکنید.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      router.push("/parents/dashboard");
    }, 550);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^09\d{9}$/.test(mobile.trim())) {
      setError("شماره همراه نمایشی باید ۱۱ رقم و با 09 شروع شود.");
      return;
    }
    if (!otpRequested) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setOtpRequested(true);
      }, 450);
      return;
    }
    if (!/^\d{4,6}$/.test(otpCode.trim())) {
      setError("کد یکبارمصرف نمایشی باید ۴ تا ۶ رقم باشد (مثال آزمایشی: 1234).");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      router.push("/parents/dashboard");
    }, 500);
  };

  const enterDemoDirectly = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/parents/dashboard");
    }, 350);
  };

  return (
    <Card className="p-6 sm:p-8 space-y-6 w-full max-w-md shadow-card">
      <div className="space-y-2 text-center">
        <StatusBadge tone="demo">احراز هویت نمایشی (Demo UI)</StatusBadge>
        <h1 className="text-2xl font-bold text-navy pt-1">ورود والدین</h1>
        <p className="text-sm text-[#4F6374]">
          دسترسی خانواده‌ها به داشبورد، وضعیت شهریه و ارتباط با آموزگار
        </p>
      </div>

      <Alert tone="warning" title="یادداشت امنیتی و محدودیت بک‌اند">
        این صفحه صرفاً رابط نمایشی است. احراز هویت واقعی، نشست امن (Session)، کد یکبارمصرف (OTP) و بازیابی رمز نیازمند پیاده‌سازی بک‌اند است و هیچ رمز واقعی ذخیره نمی‌شود.
      </Alert>

      <Tabs
        tabs={[
          { id: "password", label: "شناسه و رمز (نمونه)" },
          { id: "otp", label: "کد یکبارمصرف (نمونه)" },
        ]}
        activeTab={mode}
        onChange={(id) => {
          setMode(id as "password" | "otp");
          setError(null);
        }}
        ariaLabel="روش ورود نمایشی"
      />

      {error && (
        <Alert tone="error" title="خطای اعتبارسنجی">
          {error}
        </Alert>
      )}

      {mode === "password" ? (
        <form onSubmit={handlePasswordSubmit} noValidate className="space-y-4">
          <TextInput
            id="parent-username"
            label="شناسه یا نام کاربری نمایشی"
            placeholder="مثال: parent-demo"
            dir="ltr"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={loading}
            required
          />

          <div className="space-y-1.5">
            <label htmlFor="parent-password" className="block text-sm font-semibold text-navy">
              رمز عبور آزمایشی <span className="text-[#B91C1C]">*</span>
            </label>
            <div className="relative">
              <input
                id="parent-password"
                type={showPassword ? "text" : "password"}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                placeholder="••••••"
                className="w-full min-h-[46px] ps-3.5 pe-12 rounded-xl bg-white border border-line-strong text-ink text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-brand-blue disabled:bg-surface-subtle"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
                className="absolute top-1/2 -translate-y-1/2 end-1 min-h-[40px] min-w-[40px] rounded-lg text-[#4F6374] hover:text-navy hover:bg-brand-blue-soft inline-flex items-center justify-center"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-[#4F6374]">لطفاً از وارد کردن رمز واقعی حساب‌های خود خودداری کنید.</p>
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={loading} aria-busy={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>در حال ورود نمایشی...</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>ورود به پنل والدین</span>
              </>
            )}
          </Button>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit} noValidate className="space-y-4">
          <TextInput
            id="parent-mobile-otp"
            label="شماره همراه ثبت‌شده (نمونه)"
            placeholder="09000000000"
            dir="ltr"
            inputMode="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            disabled={loading || otpRequested}
            required
          />

          {otpRequested && (
            <TextInput
              id="parent-otp-code"
              label="کد یکبارمصرف نمایشی"
              placeholder="مثال: 1234"
              dir="ltr"
              inputMode="numeric"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              disabled={loading}
              hint="در نسخه نمایشی هیچ پیامکی ارسال نمی‌شود؛ عدد آزمایشی 1234 را وارد کنید."
              required
            />
          )}

          <Button type="submit" variant="primary" className="w-full" disabled={loading} aria-busy={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>در حال پردازش...</span>
              </>
            ) : (
              <>
                <KeyRound className="w-4 h-4" aria-hidden="true" />
                <span>{otpRequested ? "تایید کد و ورود نمایشی" : "درخواست کد یکبارمصرف (نمونه)"}</span>
              </>
            )}
          </Button>
        </form>
      )}

      <div className="pt-3 border-t border-line space-y-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full"
          disabled={loading}
          onClick={enterDemoDirectly}
        >
          مشاهده مستقیم پنل با حساب نمونه
        </Button>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4F6374]">
          <Link href="/faq" className="inline-flex items-center gap-1 hover:text-navy hover:underline min-h-[36px]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>راهنمای ورود و سوالات متداول</span>
          </Link>
          <Link href="/contact" className="hover:text-navy hover:underline min-h-[36px] inline-flex items-center">
            تماس با مدرسه
          </Link>
        </div>
      </div>
    </Card>
  );
}
