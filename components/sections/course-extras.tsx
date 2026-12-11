import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";

type Step = { title: string; description: string };
type FaqItem = { question: string; answer: string };
type Related = { title: string; body: string; cta: string };

/** Three steps from first contact to the first class. Shared by the course pages. */
export async function GetStarted() {
  const t = await getTranslations("courseExtras");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="bg-paper py-14 sm:py-20">
      <Container>
        <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
          {t("stepsTitle")}
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-card border border-navy/10 bg-ivory p-6"
            >
              <span
                aria-hidden
                className="font-board text-sm font-semibold text-red"
              >
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

// Which of the home page FAQ answers help someone choosing a course:
// starting level, online or in person, and fees (see faq.items).
const FAQ_INDEXES = [0, 2, 3];

/** The few questions people ask before they join, taken from the home page FAQ. */
export async function CourseFaq() {
  const t = await getTranslations("courseExtras");
  const tFaq = await getTranslations("faq");
  const all = tFaq.raw("items") as FaqItem[];
  const items = FAQ_INDEXES.map((i) => all[i]);

  return (
    <section className="bg-ivory py-14 sm:py-20">
      <Container>
        <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
          {t("faqTitle")}
        </h2>
        <dl className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.question}
              className="rounded-card border border-navy/10 bg-paper p-6"
            >
              <dt className="font-display text-base font-bold text-navy">
                {item.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-slate">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

const RELATED_PATHS = {
  professional: "/courses/professional",
  certification: "/courses/certification",
  corporates: "/corporates",
} as const;

/** Links to the other ways of learning, so no page is a dead end. */
export async function RelatedLinks({
  items,
}: {
  items: (keyof typeof RELATED_PATHS)[];
}) {
  const t = await getTranslations("courseExtras");

  return (
    <section className="bg-paper pt-14 sm:pt-20">
      <Container>
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((key) => {
            const item = t.raw(`related.${key}`) as Related;
            return (
              <li
                key={key}
                className="rounded-card border border-navy/10 bg-ivory p-6"
              >
                <h3 className="font-display text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {item.body}
                </p>
                <Link
                  href={RELATED_PATHS[key]}
                  className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-sky-ink underline underline-offset-4 hover:text-navy"
                >
                  {item.cta}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
