"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  MessageCircle,
  CalendarDays,
  LogOut,
  ArrowRight,
  Menu,
  X,
  ShieldAlert,
  GraduationCap,
} from "lucide-react";
import { AaftabLogo } from "@/components/ui/AaftabLogo";
import { MOCK_PARENT_STUDENT } from "@/data/schoolData";

const PORTAL_LINKS = [
  { href: "/parents/dashboard", label: "داشبورد والدین", Icon: LayoutDashboard },
  { href: "/parents/tuition", label: "شهریه و سوابق پرداخت", Icon: Wallet },
  { href: "/parents/teacher-messages", label: "ارتباط با معلم", Icon: MessageCircle },
];

export function ParentPortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-bg flex flex-col">
      {/* Top Demo Notice Banner */}
      <div className="bg-navy text-white text-xs sm:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-brand-yellow shrink-0" aria-hidden="true" />
            <span>
              <strong>پنل نمایشی والدین:</strong> تمام داده‌های دانش‌آموز، مبالغ شهریه و گفتگوها آزمایشی است و اتصال واقعی نیازمند بک‌اند امن است.
            </span>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-brand-yellow hover:underline font-semibold shrink-0"
          >
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span>بازگشت به سایت عمومی</span>
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-line px-4 h-16 flex items-center justify-between sticky top-0 z-30">
        <Link href="/parents/dashboard" aria-label="داشبورد پنل والدین آفتاب">
          <AaftabLogo compact />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="باز کردن منوی پنل والدین"
          aria-expanded={mobileMenuOpen}
          className="min-h-[44px] min-w-[44px] rounded-xl border border-line-strong text-navy inline-flex items-center justify-center"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {/* Main Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 flex flex-col lg:flex-row gap-6">
        {/* Desktop Sidebar */}
        <aside
          aria-label="منوی پنل والدین"
          className="hidden lg:flex lg:w-72 shrink-0 flex-col bg-white border border-line rounded-2xl shadow-soft p-5 h-fit sticky top-6"
        >
          <div className="pb-5 border-b border-line">
            <Link href="/parents/dashboard">
              <AaftabLogo />
            </Link>
          </div>

          <div className="my-5 p-3.5 rounded-xl bg-brand-blue-soft/70 border border-brand-blue/25">
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-brand-yellow" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1F75AD]">پروفایل نمایشی</p>
                <p className="text-sm font-bold text-navy leading-snug">{MOCK_PARENT_STUDENT.studentAlias}</p>
              </div>
            </div>
            <p className="text-xs text-[#4F6374]">{MOCK_PARENT_STUDENT.gradeLabel}</p>
          </div>

          <nav className="space-y-1.5 flex-1">
            {PORTAL_LINKS.map(({ href, label, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 min-h-[46px] px-3.5 rounded-xl text-sm font-semibold transition-colors ${
                    active
                      ? "bg-navy text-white shadow-soft"
                      : "text-navy hover:bg-brand-blue-soft"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-brand-yellow" : "text-[#1F75AD]"}`} aria-hidden="true" />
                  <span>{label}</span>
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-line space-y-1.5">
              <Link
                href="/calendar"
                className="flex items-center gap-3 min-h-[44px] px-3.5 rounded-xl text-sm font-medium text-ink hover:bg-surface-bg"
              >
                <CalendarDays className="w-4 h-4 text-[#1F75AD]" aria-hidden="true" />
                <span>تقویم آموزشی مدرسه</span>
              </Link>
              <Link
                href="/parents/login"
                className="flex items-center gap-3 min-h-[44px] px-3.5 rounded-xl text-sm font-medium text-[#991B1B] hover:bg-[#FEF2F2]"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>خروج از حالت نمایشی</span>
              </Link>
            </div>
          </nav>
        </aside>

        {/* Page Content */}
        <main id="main-content" className="flex-1 min-w-0 pb-20 lg:pb-0">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="ناوبری سریع پنل والدین"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-line px-2 py-1.5 grid grid-cols-3 gap-1 shadow-elevated"
      >
        {PORTAL_LINKS.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold px-1 ${
                active ? "bg-navy text-white" : "text-navy hover:bg-brand-blue-soft"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-brand-yellow" : "text-[#1F75AD]"}`} aria-hidden="true" />
              <span className="truncate max-w-full">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="منوی پنل والدین"
          className="fixed inset-0 z-50 bg-navy-dark/65 flex justify-start lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-72 bg-white h-full p-5 flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-line">
              <span className="font-bold text-navy">منوی پنل والدین</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن منو"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-navy hover:bg-brand-blue-soft"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="my-4 p-3 rounded-xl bg-brand-blue-soft text-xs space-y-1">
              <p className="font-bold text-navy">{MOCK_PARENT_STUDENT.studentAlias}</p>
              <p className="text-[#4F6374]">{MOCK_PARENT_STUDENT.gradeLabel}</p>
            </div>
            <nav className="space-y-1.5 flex-1">
              {PORTAL_LINKS.map(({ href, label, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-semibold ${
                    pathname === href ? "bg-navy text-white" : "text-navy hover:bg-brand-blue-soft"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </Link>
              ))}
              <Link
                href="/calendar"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-medium text-ink hover:bg-surface-bg"
              >
                <CalendarDays className="w-4 h-4 text-[#1F75AD]" />
                <span>تقویم مدرسه</span>
              </Link>
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-medium text-ink hover:bg-surface-bg"
              >
                <ArrowRight className="w-4 h-4 text-[#1F75AD]" />
                <span>سایت عمومی مدرسه</span>
              </Link>
              <Link
                href="/parents/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 min-h-[44px] px-3 rounded-xl text-sm font-medium text-[#991B1B] hover:bg-[#FEF2F2]"
              >
                <LogOut className="w-4 h-4" />
                <span>خروج نمایشی</span>
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
