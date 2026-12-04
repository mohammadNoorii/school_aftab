import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ArrowRight, ArrowLeft } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/schoolData";
import { Alert, Breadcrumb, Card, LinkButton, StatusBadge } from "@/components/ui/Primitives";
import { ShareArticleButton } from "@/components/news/ShareArticleButton";

export const dynamicParams = false;

export function generateStaticParams() {
  return NEWS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return {
      title: "خبر یافت نشد",
      description: "مطلب درخواستی در فهرست اخبار دبستان آفتاب وجود ندارد.",
    };
  }
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/news/${article.slug}` },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-surface-bg pb-16 pt-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumb
          items={[
            { label: "اخبار و اطلاعیه‌ها", href: "/news" },
            { label: article.title },
          ]}
        />

        <article className="bg-white border border-line rounded-3xl p-6 sm:p-10 shadow-soft space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge tone="info">{article.category}</StatusBadge>
              {article.isDemo && <StatusBadge tone="demo">خبر نمونه</StatusBadge>}
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm text-[#4F6374]">
              <CalendarDays className="w-4 h-4" aria-hidden="true" />
              <span>{article.jalaliDate}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-snug">
            {article.title}
          </h1>

          <p className="text-base text-[#4F6374] leading-relaxed max-w-3xl">
            {article.summary}
          </p>

          <figure className="space-y-2">
            <div className="rounded-2xl overflow-hidden border border-line bg-surface-subtle">
              <img
                src={article.image}
                alt={article.imageAlt}
                width={800}
                height={500}
                className="w-full h-auto block"
              />
            </div>
            <figcaption className="text-xs text-[#4F6374] text-center">
              {article.imageCaption}
            </figcaption>
          </figure>

          <div className="max-w-3xl space-y-6 pt-2">
            {article.content.map((section, idx) => (
              <section key={idx} className="space-y-3">
                {section.heading && (
                  <h2 className="text-xl font-bold text-navy">{section.heading}</h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-base text-ink leading-8">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <Alert tone="info" title="یادداشت داده نمونه">
            این مطلب بخشی از ساختار نمایشی فرانت‌اند است و پس از اتصال به پنل مدیریت محتوا با خبرهای رسمی مدرسه جایگزین می‌شود.
          </Alert>

          <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
            <LinkButton href="/news" variant="secondary" size="sm">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
              <span>بازگشت به فهرست اخبار</span>
            </LinkButton>
            <ShareArticleButton title={article.title} />
          </div>
        </article>

        {/* Related News */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-navy">سایر اخبار و اطلاعیه‌ها</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item) => (
              <Card key={item.slug} className="p-4 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1F75AD]">{item.category}</span>
                    <span className="text-[#4F6374]">{item.jalaliDate}</span>
                  </div>
                  <h3 className="text-sm font-bold text-navy leading-snug">
                    <Link href={`/news/${item.slug}`} className="hover:text-[#1F75AD]">
                      {item.title}
                    </Link>
                  </h3>
                </div>
                <Link
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-[#1F75AD]"
                >
                  <span>مشاهده خبر</span>
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
