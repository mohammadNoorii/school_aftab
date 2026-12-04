import React from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Info, AlertTriangle, ChevronLeft } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "navy" | "blue" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-yellow text-navy hover:bg-brand-yellow-hover active:scale-[0.99] shadow-soft border border-transparent",
  secondary:
    "bg-white text-navy border border-line-strong hover:bg-brand-blue-soft hover:border-brand-blue",
  navy: "bg-navy text-white hover:bg-navy-light border border-transparent shadow-soft",
  blue: "bg-[#1F75AD] text-white hover:bg-[#196292] border border-transparent shadow-soft",
  ghost: "bg-transparent text-navy hover:bg-brand-blue-soft border border-transparent",
  danger: "bg-[#B91C1C] text-white hover:bg-[#991B1B] border border-transparent",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-[48px] px-6 py-3 text-base",
};

export function buttonClassName({ variant = "primary", size = "md", className = "" }: ButtonStyleProps) {
  return `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 disabled:opacity-55 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant = "primary", size = "md", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClassName({ variant, size, className })} {...props} />;
}

interface LinkButtonProps extends ButtonStyleProps {
  href: string;
  children: React.ReactNode;
}

export function LinkButton({ href, variant = "primary", size = "md", className = "", children }: LinkButtonProps) {
  return (
    <Link href={href} className={buttonClassName({ variant, size, className })}>
      {children}
    </Link>
  );
}

export function Card({
  children,
  className = "",
  as: Component = "div",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
  id?: string;
}) {
  return (
    <Component
      id={id}
      className={`bg-white border border-line rounded-2xl shadow-soft ${className}`}
    >
      {children}
    </Component>
  );
}

export type BadgeTone = "info" | "success" | "warning" | "error" | "neutral" | "demo";

const badgeStyles: Record<BadgeTone, string> = {
  info: "bg-[#DBEAFE] text-[#1E3A8A] border-[#93C5FD]",
  success: "bg-[#DCFCE7] text-[#14532D] border-[#86EFAC]",
  warning: "bg-[#FEF3C7] text-[#78350F] border-[#FCD34D]",
  error: "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
  neutral: "bg-[#EEF4FA] text-navy border-line-strong",
  demo: "bg-brand-yellow-soft text-[#78350F] border-[#F4B62E]/60",
};

export function StatusBadge({
  tone = "neutral",
  icon,
  children,
  className = "",
}: {
  tone?: BadgeTone;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${badgeStyles[tone]} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}

export function Alert({
  tone = "info",
  title,
  children,
  className = "",
}: {
  tone?: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const config = {
    info: {
      wrap: "bg-[#EFF6FF] border-[#93C5FD] text-[#1E3A8A]",
      Icon: Info,
    },
    success: {
      wrap: "bg-[#F0FDF4] border-[#86EFAC] text-[#14532D]",
      Icon: CheckCircle2,
    },
    warning: {
      wrap: "bg-[#FFFBEB] border-[#FCD34D] text-[#78350F]",
      Icon: AlertTriangle,
    },
    error: {
      wrap: "bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]",
      Icon: AlertCircle,
    },
  }[tone];

  const Icon = config.Icon;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`flex items-start gap-3 p-4 rounded-xl border text-sm leading-relaxed ${config.wrap} ${className}`}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
      <div className="space-y-1 min-w-0">
        {title && <p className="font-bold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#4F6374]">
        <li>
          <Link
            href="/"
            className="inline-flex items-center min-h-[36px] px-1.5 rounded-md hover:text-navy hover:underline focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            صفحه اصلی
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              <ChevronLeft className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="inline-flex items-center min-h-[36px] px-1.5 rounded-md hover:text-navy hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-navy px-1.5">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-line rounded-2xl p-8 sm:p-10 text-center max-w-xl mx-auto shadow-soft">
      {icon && (
        <div className="w-14 h-14 rounded-2xl bg-brand-blue-soft text-[#1F75AD] flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-navy mb-2">{title}</h3>
      <p className="text-sm text-[#4F6374] leading-relaxed mb-5">{description}</p>
      {action}
    </div>
  );
}

export function Skeleton({ className = "h-6 w-full" }: { className?: string }) {
  return <div className={`animate-pulse rounded-lg bg-[#E3EAF1] ${className}`} aria-hidden="true" />;
}
