import { useTranslations } from "next-intl";
import { Clock } from "iconoir-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactButton } from "@/components/contact/contact-dialog";
import { Link } from "@/i18n/navigation";

// Cambridge's own page on the four qualifications.
const CAMBRIDGE_QUALIFICATIONS_URL =
  "https://www.cambridgeenglish.org/exams-and-tests/qualifications/";

type Stage = { code: string; name: string; description: string };
type ProCourse = { name: string; duration: string; description: string };

/** The two kinds of course individuals can choose: Cambridge certification and Professional English. */
export function Courses() {
  const t = useTranslations("courses");
  const stages = t.raw("certification.stages") as Stage[];
  const proCourses = t.raw("professional.courses") as ProCourse[];
  const tNewTab = useTranslations("howItWorks.individuals");

  return (
    <section id="courses" className="bg-paper pt-14 pb-6 sm:pt-24 sm:pb-8">
      <Container>
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-5">
          {/* Certification: four Cambridge stages in one path. */}
          <div className="flex flex-col rounded-card border border-navy/10 bg-ivory p-7 sm:p-9 lg:col-span-3">
            <p className="font-board text-xs font-semibold tracking-[0.2em] text-sky-ink uppercase">
              {t("certification.label")}
            </p>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-navy">
              {t("certification.title")}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
              {t("certification.body")}
            </p>

            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy">
              <Clock className="size-4 text-sky-ink" aria-hidden />
              {t("certification.duration")}
            </p>

            <p className="mt-6 font-board text-xs font-semibold tracking-[0.2em] text-slate uppercase">
              {t("certification.stagesLabel")}
            </p>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {stages.map((stage, i) => (
                <li
                  key={stage.code}
                  className="rounded-stub border border-navy/10 bg-paper p-4"
                >
                  <span
                    className={
                      "inline-flex h-8 items-center rounded-full px-3 font-board text-sm font-semibold " +
                      [
                        "bg-ice text-sky-ink",
                        "bg-sky text-navy",
                        "bg-sky-ink text-white",
                        "bg-navy text-white",
                      ][i]
                    }
                  >
                    {stage.code}
                  </span>
                  <h4 className="mt-2 font-display text-base font-bold text-navy">
                    {stage.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-xs leading-relaxed text-slate">
              {t("certification.note")}
            </p>
            <p className="mt-2 text-sm font-medium">
              <a
                href={CAMBRIDGE_QUALIFICATIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-ink underline underline-offset-4 hover:text-navy"
              >
                {t("certification.moreInfo")}
                <span className="sr-only"> ({tNewTab("opensNewTab")})</span>
              </a>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ContactButton
                source="courses_certification"
                direct
                variant="primary"
                size="md"
              >
                {t("cta")}
              </ContactButton>
              <Link
                href="/courses/certification"
                className="inline-flex min-h-11 items-center text-sm font-medium text-sky-ink underline underline-offset-4 hover:text-navy"
              >
                {t("learnMore")}
              </Link>
            </div>
          </div>

          {/* Professional English: spoken only, or the complete course. */}
          <div className="flex flex-col rounded-card border border-navy/10 bg-ivory p-7 sm:p-9 lg:col-span-2">
            <p className="font-board text-xs font-semibold tracking-[0.2em] text-sky-ink uppercase">
              {t("professional.label")}
            </p>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-navy">
              {t("professional.title")}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate">
              {t("professional.body")}
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {proCourses.map((course) => (
                <li
                  key={course.name}
                  className="rounded-stub border border-navy/10 bg-paper p-4"
                >
                  <h4 className="font-display text-base font-bold text-navy">
                    {course.name}
                  </h4>
                  <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    <Clock className="size-4 text-sky-ink" aria-hidden />
                    {course.duration}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate">
                    {course.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ContactButton
                source="courses_professional"
                direct
                variant="primary"
                size="md"
              >
                {t("cta")}
              </ContactButton>
              <Link
                href="/courses/professional"
                className="inline-flex min-h-11 items-center text-sm font-medium text-sky-ink underline underline-offset-4 hover:text-navy"
              >
                {t("learnMore")}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
