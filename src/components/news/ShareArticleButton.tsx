"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/Primitives";
import { Toast } from "@/components/ui/Interactive";

export function ShareArticleButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to copy
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && url) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setToast("نشانی خبر در حافظه کپی شد.");
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <>
      <Button type="button" variant="secondary" size="sm" onClick={handleShare}>
        {copied ? <Check className="w-4 h-4 text-[#14532D]" /> : <Share2 className="w-4 h-4 text-[#1F75AD]" />}
        <span>{copied ? "کپی شد" : "اشتراک‌گذاری خبر"}</span>
      </Button>
      <Toast message={toast} onClose={() => setToast(null)} />
    </>
  );
}
