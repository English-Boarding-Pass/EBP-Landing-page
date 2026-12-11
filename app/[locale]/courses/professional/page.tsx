import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, OpenNewWindow } from "iconoir-react";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData } from "@/lib/structured-data";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/sections/page-hero";
import { ContactButton } from "@/components/contact/contact-dialog";
import { RelatedLinks } from "@/components/sections/course-extras";
import { TestEnglishButton } from "@/components/analytics/test-english-button";

type Course = { name: string; duration: string; description: string };
type Detail = { skills: number[]; choose: string };
type Skill = { name: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.professional" });

  return pageMetadata({
    locale,
    path: "/courses/professional",
    title: t("title"),
    description: t("description"),
  });
}

export default async function ProfessionalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("professionalPage");
  const tCourses = await getTranslations("courses");
  const tNav = await getTranslations("nav");
  const tSkills = await getTranslations("science.skills");
  const tIndividuals = await getTranslations("howItWorks.individuals");
  const courses = tCourses.raw("professional.courses") as Course[];
  const details = t.raw("courses") as Detail[];
  const skills = tSkills.raw("items") as Skill[];

  return (
    <main id="main-content">
      <JsonLd
        data={breadcrumbData(locale, tNav("home"), {
          name: tNav("professional"),
          path: "/courses/professional",
        })}
      />
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      >
        <ContactButton
          source="professional_hero"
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
            <h3 className="mt-8 font-display text-xl font-bold text-navy">
              {t("about.whoTitle")}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate">
              {t("about.who")}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <Container>
          <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
            {t("coursesTitle")}
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {courses.map((course, i) => (
              <article
                key={course.name}
                className="flex flex-col rounded-card border border-navy/10 bg-ivory p-7 sm:p-9"
              >
                <h3 className="font-display text-2xl font-extrabold text-navy">
                  {course.name}
                </h3>
                <p className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-navy">
                  <Clock className="size-5 text-sky-ink" aria-hidden />
                  {course.duration}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {course.description}
                </p>

                <p className="mt-6 font-board text-xs font-semibold tracking-[0.2em] text-slate uppercase">
                  {t("skillsLabel")}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {details[i].skills.map((index) => (
                    <li
                      key={index}
                      className="rounded-full bg-paper px-3.5 py-1.5 text-sm font-medium text-navy ring-1 ring-navy/10"
                    >
                      {skills[index].name}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 flex-1 text-sm leading-relaxed text-slate">
                  <span className="font-semibold text-navy">
                    {t("chooseLabel")}
                  </span>{" "}
                  {details[i].choose}
                </p>
                <div className="mt-6">
                  <ContactButton
                    source={`professional_course_${i + 1}`}
                    direct
                    variant="primary"
                    size="md"
                  >
                    {t("cta")}
                  </ContactButton>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <RelatedLinks items={["certification", "corporates"]} />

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
                source="professional_start"
                variant="primary"
                size="md"
                aria-label={`${tIndividuals("testCta")} (${tIndividuals("opensNewTab")})`}
              >
                {tIndividuals("testCta")}
                <OpenNewWindow className="size-4" aria-hidden />
              </TestEnglishButton>
              <ContactButton
                source="professional_start"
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
