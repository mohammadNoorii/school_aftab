import React from "react";
import { Breadcrumb, BreadcrumbItem, StatusBadge } from "@/components/ui/Primitives";

export function PageHero({
  title,
  description,
  breadcrumbs,
  badge,
  actions,
}: {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
  actions?: React.ReactNode;
}) {
  return (
    <section className="bg-gradient-to-b from-[#EBF5FD] via-[#F4F9FE] to-surface-bg border-b border-line py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumbs} />
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            {badge && <StatusBadge tone="demo">{badge}</StatusBadge>}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[#4F6374] leading-relaxed">
              {description}
            </p>
          </div>
          {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
