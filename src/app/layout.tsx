import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "دبستان غیردولتی پسرانه آفتاب | ارومیه",
    template: "%s | دبستان پسرانه آفتاب ارومیه",
  },
  description:
    "وب‌سایت معرفی برنامه‌های آموزشی، فضاها، اخبار، تقویم و خدمات خانواده دبستان غیردولتی پسرانه آفتاب در ارومیه.",
  metadataBase: new URL("https://aaftab-school-example.ir"),
  openGraph: {
    locale: "fa_IR",
    type: "website",
    siteName: "دبستان غیردولتی پسرانه آفتاب — ارومیه",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen flex flex-col bg-surface-bg text-ink antialiased">
        <a href="#main-content" className="skip-link">
          پرش به محتوای اصلی
        </a>
        {children}
      </body>
    </html>
  );
}
