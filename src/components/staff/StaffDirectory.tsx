"use client";

import React, { useState } from "react";
import { UserRound, Shield } from "lucide-react";
import { STAFF_MEMBERS, StaffRoleCategory } from "@/data/schoolData";
import { Card, StatusBadge } from "@/components/ui/Primitives";
import { Tabs } from "@/components/ui/Interactive";

const ROLE_TABS: { id: "all" | StaffRoleCategory; label: string }[] = [
  { id: "all", label: "همه بخش‌ها" },
  { id: "مدیریت و معاونت", label: "مدیریت و معاونت" },
  { id: "آموزگاران", label: "آموزگاران" },
  { id: "مشاوره و امور تربیتی", label: "مشاوره و امور تربیتی" },
  { id: "کادر اجرایی", label: "کادر اجرایی" },
];

export function StaffDirectory() {
  const [activeRole, setActiveRole] = useState<"all" | StaffRoleCategory>("all");

  const filtered =
    activeRole === "all"
      ? STAFF_MEMBERS
      : STAFF_MEMBERS.filter((m) => m.roleCategory === activeRole);

  const tabsWithCounts = ROLE_TABS.map((t) => ({
    id: t.id,
    label: t.label,
    count:
      t.id === "all"
        ? STAFF_MEMBERS.length
        : STAFF_MEMBERS.filter((m) => m.roleCategory === t.id).length,
  }));

  return (
    <div className="space-y-6">
      <Tabs
        tabs={tabsWithCounts}
        activeTab={activeRole}
        onChange={(id) => setActiveRole(id as "all" | StaffRoleCategory)}
        ariaLabel="فیلتر نقش کادر آموزشی"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((member) => (
          <Card key={member.id} className="p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="w-16 h-16 rounded-2xl bg-brand-blue-soft border border-line-strong flex items-center justify-center shrink-0">
                  <UserRound className="w-8 h-8 text-[#1F75AD]" aria-hidden="true" />
                </div>
                <StatusBadge tone="demo">Placeholder</StatusBadge>
              </div>

              <div>
                <p className="text-xs font-bold text-[#1F75AD] mb-1">{member.roleLabel}</p>
                <h2 className="text-base sm:text-lg font-bold text-navy leading-snug">
                  {member.displayTitle}
                </h2>
              </div>

              <p className="text-sm text-[#4F6374] leading-relaxed">{member.summary}</p>
            </div>

            <div className="pt-3 border-t border-line flex items-center gap-2 text-xs text-[#4F6374]">
              <Shield className="w-4 h-4 text-[#1F75AD] shrink-0" aria-hidden="true" />
              <span>بدون افشای اطلاعات تماس شخصی همکاران</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
