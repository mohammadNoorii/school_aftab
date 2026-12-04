/**
 * ابزارهای تاریخ شمسی (جلالی) و تبدیل اعداد به فارسی با استفاده از تقویم رسمی Intl مرورگر و Node
 */

export const PERSIAN_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
] as const;

export const PERSIAN_WEEKDAYS_SHORT = [
  "شنبه",
  "یک‌شنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنج‌شنبه",
  "جمعه",
] as const;

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function toEnglishDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
}

const persianFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function toJalali(date: Date): { jy: number; jm: number; jd: number } {
  const parts = persianFormatter.formatToParts(date);
  const jy = Number(parts.find((p) => p.type === "year")?.value ?? 1405);
  const jm = Number(parts.find((p) => p.type === "month")?.value ?? 1);
  const jd = Number(parts.find((p) => p.type === "day")?.value ?? 1);
  return { jy, jm, jd };
}

/**
 * تبدیل تاریخ شمسی به Date میلادی متناظر با تطبیق دقیق بر تقویم Intl
 */
export function jalaliToGregorianDate(jy: number, jm: number, jd: number): Date {
  // تخمین اولیه بر اساس سال میلادی متناظر
  const approxGregYear = jy + 621;
  const approxDate = new Date(approxGregYear, 2, 20); // حدود فروردین
  // گام زدن روزشمار از ابتدای تخمین با جست‌وجوی باینری بر روی بازه [-40, +420] روز
  let low = -40;
  let high = 420;
  const targetKey = jy * 10000 + jm * 100 + jd;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = new Date(approxDate.getFullYear(), approxDate.getMonth(), approxDate.getDate() + mid);
    const j = toJalali(candidate);
    const key = j.jy * 10000 + j.jm * 100 + j.jd;
    if (key === targetKey) {
      return candidate;
    }
    if (key < targetKey) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return approxDate;
}

export function getJalaliMonthLength(jy: number, jm: number): number {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  // بررسی ۲۹ یا ۳۰ اسفند
  const esfand30 = jalaliToGregorianDate(jy, 12, 30);
  const check = toJalali(esfand30);
  return check.jy === jy && check.jm === 12 && check.jd === 30 ? 30 : 29;
}

/**
 * بازگرداندن شاخص روز هفته در تقویم ایرانی: ۰ = شنبه ... ۶ = جمعه
 */
export function getJalaliFirstWeekday(jy: number, jm: number): number {
  const firstDayDate = jalaliToGregorianDate(jy, jm, 1);
  // Date.getDay(): 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  return (firstDayDate.getDay() + 1) % 7;
}

export function formatJalaliFull(jy: number, jm: number, jd: number): string {
  const monthName = PERSIAN_MONTHS[jm - 1] ?? "";
  return `${toPersianDigits(jd)} ${monthName} ${toPersianDigits(jy)}`;
}
