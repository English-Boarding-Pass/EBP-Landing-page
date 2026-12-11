import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { OpenNewWindow } from "iconoir-react";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData } from "@/lib/structured-data";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/sections/page-hero";
import { Courses } from "@/components/sections/courses";
import { ContactButton } from "@/components/contact/contact-dialog";
import { TestEnglishButton } from "@/components/analytics/test-english-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.individuals" });

  return pageMetadata({
    locale,
    path: "/individuals",
    title: t("title"),
    description: t("description"),
  });
}

// The page for students learning on their own: the two kinds of course, and a
// way in for people who are not sure where to start.
export default async function IndividualsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("individuals");
  const tNav = await getTranslations("nav");
  const tStudents = await getTranslations("howItWorks.students");

  return (
    <main id="main-content">
      <JsonLd
        data={breadcrumbData(locale, tNav("home"), {
          name: tNav("individuals"),
          path: "/individuals",
        })}
      />
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      >
        <ContactButton
          source="individuals_hero"
          direct
          variant="accent"
          size="lg"
        >
          {t("cta")}
        </ContactButton>
      </PageHero>

      <Courses />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="rounded-card border border-navy/10 bg-ivory p-7 sm:p-9">
            <h2 className="font-display text-2xl font-extrabold text-navy">
              {t("start.title")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
              {t("start.body")}
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate">
              {tStudents("testNote")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <TestEnglishButton
                source="individuals_start"
                variant="primary"
                size="md"
                aria-label={`${tStudents("testCta")} (${tStudents("opensNewTab")})`}
              >
                {tStudents("testCta")}
                <OpenNewWindow className="size-4" aria-hidden />
              </TestEnglishButton>
              <ContactButton
                source="individuals_start"
                direct
                variant="primary"
                size="md"
              >
                {t("cta")}
              </ContactButton>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
