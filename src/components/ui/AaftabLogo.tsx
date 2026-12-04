import React from "react";

export function AaftabLogo({
  darkText = true,
  compact = false,
}: {
  darkText?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={compact ? 38 : 44}
        height={compact ? 34 : 40}
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Sun rays */}
        <path
          d="M32 4V10M16 10L20 15M48 10L44 15M9 22L15 24M55 22L49 24"
          stroke="#F4B62E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Rising Sun */}
        <path d="M19 31C19 23.82 24.82 18 32 18C39.18 18 45 23.82 45 31H19Z" fill="#F4B62E" />
        {/* Open Book */}
        <path
          d="M8 34C16 30.5 24.5 31.5 32 36C39.5 31.5 48 30.5 56 34V47C48 43.5 39.5 44.5 32 49C24.5 44.5 16 43.5 8 47V34Z"
          fill={darkText ? "#12385B" : "#FFFFFF"}
        />
        <path
          d="M12 37C18.5 34.5 25 35.5 32 39.5C39 35.5 45.5 34.5 52 37"
          stroke={darkText ? "#2F8FCC" : "#F4B62E"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className={`font-bold ${compact ? "text-sm sm:text-base" : "text-base sm:text-lg"} ${darkText ? "text-navy" : "text-white"}`}>
          دبستان پسرانه آفتاب
        </span>
        {!compact && (
          <span className={`text-[11px] sm:text-xs ${darkText ? "text-[#4F6374]" : "text-[#CBE7FB]"}`}>
            هر روز، یک کشف تازه • ارومیه
          </span>
        )}
      </span>
    </span>
  );
}
