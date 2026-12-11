import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";

type Related = { title: string; body: string; cta: string };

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
