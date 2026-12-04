import React from "react";
import { ParentPortalShell } from "@/components/layout/ParentPortalShell";

export default function ParentPortalLayout({ children }: { children: React.ReactNode }) {
  return <ParentPortalShell>{children}</ParentPortalShell>;
}
