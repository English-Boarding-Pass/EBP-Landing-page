import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, OpenNewWindow } from "iconoir-react";
import { clsx } from "clsx";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData } from "@/lib/structured-data";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/sections/page-hero";
import { ContactButton } from "@/components/contact/contact-dialog";
import { RelatedLinks } from "@/components/sections/course-extras";
import { TestEnglishButton } from "@/components/analytics/test-english-button";

type Stage = { code: string; name: string; description: string };
type Skill = { name: string; description: string };

const bandClasses = [
  "bg-ice text-sky-ink",
  "bg-sky text-navy",
  "bg-sky-ink text-white",
  "bg-navy text-white",
];

// Cambridge's own page on the four qualifications.
const CAMBRIDGE_QUALIFICATIONS_URL =
  "https://www.cambridgeenglish.org/exams-and-tests/qualifications/";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.certification" });

  return pageMetadata({
    locale,
    path: "/courses/certification",
    title: t("title"),
    description: t("description"),
  });
}

export default async function CertificationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("certificationPage");
  const tCourses = await getTranslations("courses");
  const tNav = await getTranslations("nav");
  const tSkills = await getTranslations("science.skills");
  const tIndividuals = await getTranslations("howItWorks.individuals");
  const tExtras = await getTranslations("courseExtras");
  const goodFor = tExtras.raw("goodFor") as string[];
  const tTable = await getTranslations("science.cefr.table");
  const ieltsLabel = (tTable.raw("columns") as string[])[2];
  const tableRows = tTable.raw("rows") as string[][];
  const stages = tCourses.raw("certification.stages") as Stage[];
  const skills = tSkills.raw("items") as Skill[];

  return (
    <main id="main-content">
      <JsonLd
        data={breadcrumbData(locale, tNav("home"), {
          name: tNav("certification"),
          path: "/courses/certification",
        })}
      />
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      >
        <ContactButton
          source="certification_hero"
          direct
          variant="accent"
          size="lg"
        >
          {t("cta")}
        </ContactButton>
      </PageHero>

      <section className="bg-paper pt-14 sm:pt-20">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {t("about.title")}
            </h2>
            {(t.raw("about.paragraphs") as string[]).map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 text-base leading-relaxed text-slate"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
            {t("stagesTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
            {t("stagesBody")}
          </p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, i) => (
              <li
                key={stage.code}
                className="rounded-card border border-navy/10 bg-ivory p-6"
              >
                <span
                  className={clsx(
                    "inline-flex h-9 items-center rounded-full px-3.5 font-board text-sm font-semibold",
                    bandClasses[i],
                  )}
                >
                  {stage.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">
                  {stage.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {stage.description}
                </p>
                <p className="mt-4 text-xs text-slate">
                  <span className="font-semibold text-navy">{ieltsLabel}:</span>{" "}
                  {tableRows.find(([level]) => level === stage.code)?.[2]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  <span className="font-semibold text-navy">
                    {tExtras("goodFit")}
                  </span>{" "}
                  {goodFor[i]}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm font-medium">
            <a
              href={CAMBRIDGE_QUALIFICATIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-ink underline underline-offset-4 hover:text-navy"
            >
              {tCourses("certification.moreInfo")}
              <span className="sr-only"> ({tIndividuals("opensNewTab")})</span>
            </a>
          </p>
        </Container>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {t("durationTitle")}
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-navy">
              <Clock className="size-5 text-sky-ink" aria-hidden />
              {t("durationBody")}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {t("skillsTitle")}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
              {t("skillsBody")}
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {skills.map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-stub border border-navy/10 bg-paper p-4"
                >
                  <h3 className="font-display text-base font-bold text-navy">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate">
                    {skill.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <RelatedLinks items={["professional", "corporates"]} />

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <div className="rounded-card border border-navy/10 bg-ivory p-7 sm:p-9">
            <h2 className="font-display text-2xl font-extrabold text-navy">
              {t("startTitle")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
              {t("startBody")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <TestEnglishButton
                source="certification_start"
                variant="primary"
                size="md"
                aria-label={`${tIndividuals("testCta")} (${tIndividuals("opensNewTab")})`}
              >
                {tIndividuals("testCta")}
                <OpenNewWindow className="size-4" aria-hidden />
              </TestEnglishButton>
              <ContactButton
                source="certification_start"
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
