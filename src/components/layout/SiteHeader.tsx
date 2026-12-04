"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Clock,
  Menu,
  X,
  UserCheck,
  PenLine,
  SearchCheck,
  HelpCircle,
} from "lucide-react";
import { AaftabLogo } from "@/components/ui/AaftabLogo";
import { buttonClassName } from "@/components/ui/Primitives";
import { SCHOOL_INFO } from "@/data/schoolData";

const PUBLIC_NAV_ITEMS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/about", label: "درباره ما" },
  { href: "/programs", label: "برنامه‌ها" },
  { href: "/facilities", label: "امکانات" },
  { href: "/staff", label: "کادر آموزشی" },
  { href: "/news", label: "اخبار" },
  { href: "/calendar", label: "تقویم" },
  { href: "/gallery", label: "گالری" },
  { href: "/contact", label: "تماس" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        triggerBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-soft">
      {/* Top Utility Bar */}
      <div className="bg-navy text-white text-xs sm:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[40px] py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#E9F4FC]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-yellow shrink-0" aria-hidden="true" />
              <span>{SCHOOL_INFO.city}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#CBE7FB]">
              <Clock className="w-3.5 h-3.5 text-brand-yellow shrink-0" aria-hidden="true" />
              <span>{SCHOOL_INFO.officeHoursPlaceholder}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-xs">
            <Link
              href="/admissions/tracking"
              className="inline-flex items-center gap-1 min-h-[32px] px-2 rounded-md text-[#E9F4FC] hover:text-brand-yellow transition-colors"
            >
              <SearchCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>پیگیری ثبت‌نام</span>
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1 min-h-[32px] px-2 rounded-md text-[#E9F4FC] hover:text-brand-yellow transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>پرسش‌های پرتکرار</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white/95 backdrop-blur border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3">
          <Link
            href="/"
            className="shrink-0 rounded-xl py-1 focus-visible:ring-2 focus-visible:ring-brand-blue"
            aria-label="صفحه اصلی دبستان پسرانه آفتاب"
          >
            <AaftabLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="ناوبری اصلی" className="hidden xl:flex items-center gap-1">
            {PUBLIC_NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-2.5 min-h-[44px] inline-flex items-center rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? "text-navy bg-brand-blue-soft"
                      : "text-ink hover:text-navy hover:bg-surface-bg"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 inset-x-3 h-[3px] rounded-full bg-brand-yellow"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Tablet Condensed Nav */}
          <nav aria-label="ناوبری اصلی" className="hidden lg:flex xl:hidden items-center gap-0.5">
            {PUBLIC_NAV_ITEMS.slice(0, 7).map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-2.5 py-2 min-h-[44px] inline-flex items-center rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    active ? "text-navy bg-brand-blue-soft" : "text-ink hover:bg-surface-bg"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/parents/login"
              className={`hidden sm:inline-flex ${buttonClassName({
                variant: "secondary",
                size: "sm",
              })}`}
            >
              <UserCheck className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
              <span>ورود والدین</span>
            </Link>

            <Link
              href="/admissions"
              className={buttonClassName({
                variant: "primary",
                size: "sm",
                className: "px-3.5 sm:px-4",
              })}
            >
              <PenLine className="w-4 h-4" aria-hidden="true" />
              <span>ثبت‌نام</span>
            </Link>

            <button
              ref={triggerBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="باز کردن منوی ناوبری"
              className="xl:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-line-strong bg-white text-navy hover:bg-brand-blue-soft"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="منوی ناوبری موبایل"
          className="fixed inset-0 z-50 bg-navy-dark/65 backdrop-blur-[2px] flex justify-start"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setDrawerOpen(false);
              triggerBtnRef.current?.focus();
            }
          }}
        >
          <div className="w-full max-w-[320px] h-full bg-white shadow-elevated flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-line bg-surface-bg">
              <AaftabLogo compact />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  triggerBtnRef.current?.focus();
                }}
                aria-label="بستن منو"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-navy hover:bg-brand-blue-soft"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="منوی صفحات" className="p-4 flex-1 space-y-1">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center justify-between min-h-[46px] px-3.5 rounded-xl font-semibold text-sm transition-colors ${
                      active
                        ? "bg-navy text-white"
                        : "text-navy hover:bg-brand-blue-soft"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="my-3 border-t border-line pt-3 space-y-1">
                <Link
                  href="/admissions/tracking"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium text-ink hover:bg-brand-blue-soft"
                >
                  پیگیری درخواست ثبت‌نام
                </Link>
                <Link
                  href="/faq"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium text-ink hover:bg-brand-blue-soft"
                >
                  پرسش‌های پرتکرار (FAQ)
                </Link>
              </div>
            </nav>

            <div className="p-4 border-t border-line bg-surface-bg space-y-2.5">
              <Link
                href="/admissions"
                onClick={() => setDrawerOpen(false)}
                className={buttonClassName({ variant: "primary", className: "w-full" })}
              >
                <PenLine className="w-4 h-4" aria-hidden="true" />
                <span>شروع ثبت‌نام آنلاین</span>
              </Link>
              <Link
                href="/parents/login"
                onClick={() => setDrawerOpen(false)}
                className={buttonClassName({ variant: "secondary", className: "w-full" })}
              >
                <UserCheck className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
                <span>ورود به پنل والدین</span>
              </Link>
              <p className="text-[11px] text-[#4F6374] leading-relaxed pt-1">
                {SCHOOL_INFO.city} — {SCHOOL_INFO.officeHoursPlaceholder}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
