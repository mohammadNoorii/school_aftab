import React from "react";
import { Skeleton } from "@/components/ui/Primitives";

export default function GlobalLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6" aria-busy="true" aria-label="در حال بارگذاری صفحه">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-6 w-full max-w-2xl" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <Skeleton className="h-56 rounded-2xl" />
        <Skeleton className="h-56 rounded-2xl" />
        <Skeleton className="h-56 rounded-2xl" />
      </div>
    </div>
  );
}
