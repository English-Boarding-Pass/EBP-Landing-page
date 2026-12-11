"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { Menu, NavArrowDown, Xmark } from "iconoir-react";
import { Logo } from "@/components/brand/logo";
import { ContactButton } from "@/components/contact/contact-dialog";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { Link } from "@/i18n/navigation";

// `page` items are their own routes; `section` items are anchors on the home page.
const navItems = [
  { key: "howItWorks", section: "how-it-works" },
  {
    key: "courses",
    page: "/individuals",
    children: [
      { key: "certification", page: "/courses/certification" },
      { key: "professional", page: "/courses/professional" },
    ],
  },
  { key: "corporates", page: "/corporates" },
  { key: "science", page: "/science" },
  { key: "teachers", section: "teachers" },
  { key: "faq", section: "faq" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  // On phones the two courses stay folded under "Courses" until it is tapped.
  const [coursesOpen, setCoursesOpen] = useState(false);

  // Lock page scroll while the mobile menu is open. scrollbar-gutter: stable
  // (global CSS) keeps the page from shifting when the scrollbar goes.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

  // Tamil labels run wide, so Tamil keeps the hamburger until 1700px. Written out
  // in full so Tailwind can see every class.
  const inlineNav =
    locale === "ta"
      ? {
          show: "min-[1700px]:flex",
          block: "min-[1700px]:block",
          hide: "min-[1700px]:hidden",
        }
      : { show: "xl:flex", block: "xl:block", hide: "xl:hidden" };

  const desktopLink =
    "inline-flex min-h-11 shrink-0 items-center font-body text-sm font-medium whitespace-nowrap text-white/85 transition-colors hover:text-white";
  const mobileLink =
    "rounded-lg px-3 py-2.5 font-body text-base font-medium text-white/85 hover:bg-white/5 hover:text-white";

  function renderLinks(
    className: string,
    onClick?: () => void,
    mobile?: boolean,
  ) {
    return navItems.map((item) => {
      if ("children" in item) {
        const parent = (
          <Link href={item.page} onClick={onClick} className={className}>
            {t(item.key)}
            <NavArrowDown className="ml-1 size-3.5" aria-hidden />
          </Link>
        );
        // Phones: "Courses" is a button that unfolds the two courses.
        if (mobile) {
          return (
            <div key={item.key} className="flex flex-col gap-1">
              <button
                type="button"
                aria-expanded={coursesOpen}
                aria-controls="mobile-courses"
                onClick={() => setCoursesOpen((v) => !v)}
                className={clsx(
                  className,
                  "flex w-full items-center justify-between text-left",
                )}
              >
                {t(item.key)}
                <NavArrowDown
                  className={clsx(
                    "size-4 transition-transform",
                    coursesOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
              {coursesOpen ? (
                <div id="mobile-courses" className="flex flex-col gap-1">
                  {[
                    { key: "allCourses", page: item.page },
                    ...item.children,
                  ].map((child) => (
                    <Link
                      key={child.key}
                      href={child.page}
                      onClick={onClick}
                      className={clsx(className, "ml-4 text-white/70")}
                    >
                      {t(child.key)}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          );
        }
        // Desktop: the two courses open under the link on hover or keyboard focus.
        return (
          <div key={item.key} className="group relative">
            {parent}
            <div className="invisible absolute top-full left-1/2 z-10 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="nav-glass nav-glass-sheet w-64 rounded-2xl p-2">
                {item.children.map((child) => (
                  <Link
                    key={child.key}
                    href={child.page}
                    className="block rounded-xl px-4 py-3 font-body text-sm font-medium whitespace-nowrap text-white/85 hover:bg-white/10 hover:text-white"
                  >
                    {t(child.key)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        );
      }
      return "page" in item ? (
        <Link
          key={item.key}
          href={item.page}
          onClick={onClick}
          className={className}
        >
          {t(item.key)}
        </Link>
      ) : (
        // A plain anchor: it scrolls in place on the home page and loads the
        // home page at that section from anywhere else.
        <a
          key={item.key}
          href={`/${locale}#${item.section}`}
          onClick={onClick}
          className={className}
        >
          {t(item.key)}
        </a>
      );
    });
  }

  return (
    // Zero-height shell: the floating pill overlaps the top of the page
    // instead of pushing it down, so the first section runs right to the top.
    // From sm up it is sticky and follows the page. On phones it stays at the
    // top of the page and scrolls away, so it never covers the small screen.
    <header className="pointer-events-none absolute inset-x-0 top-0 z-(--z-header) h-0 sm:sticky">
      <a
        href="#main-content"
        className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-navy"
      >
        {t("skipToContent")}
      </a>
      <div
        className={clsx(
          "mx-auto max-w-[82rem] px-2 pt-3 sm:px-4",
          locale === "ta" && "min-[1700px]:max-w-[100rem]",
        )}
      >
        <div
          id="site-nav"
          className="nav-glass pointer-events-auto relative rounded-[2.25rem] sm:rounded-full"
        >
          {/* Tall enough for the full logo lockup, and padded away from the pill's curved ends so nothing looks clipped. */}
          <div
            className={clsx(
              // The pill reaches further out, but its content keeps its old
              // width and stays centred, so the logo and button don't move.
              "mx-auto flex min-h-16 w-full max-w-[77.5rem] items-center justify-between gap-4 py-2.5 pr-2 pl-5 sm:min-h-20 sm:py-3 sm:pr-3 sm:pl-9",
              locale === "ta" && "min-[1700px]:max-w-[92rem]",
            )}
          >
            {/* The wordmark is the link's name; screen readers also hear where it goes. */}
            <Link href="/" className="shrink-0">
              <Logo
                variant="inverted"
                size="sm"
                taglineClassName="hidden sm:block"
              />
              <span className="sr-only">{t("home")}</span>
            </Link>

            <nav
              aria-label={t("primary")}
              className={clsx(
                "hidden items-center gap-8 2xl:gap-10",
                inlineNav.show,
              )}
            >
              {renderLinks(desktopLink)}
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              {/* Much of the audience can't read the English nav, so the language choice is always on screen: in the bar from sm up, in its own row on phones. */}
              <div className="hidden sm:block">
                <LanguageSwitch tone="white" />
              </div>
              <div className={clsx("hidden", inlineNav.block)}>
                <ContactButton source="header" variant="accent" size="md">
                  {t("cta")}
                </ContactButton>
              </div>
              <button
                type="button"
                className={
                  "inline-flex size-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10 " +
                  inlineNav.hide
                }
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-nav"
                onClick={() => {
                  setOpen((v) => !v);
                  setCoursesOpen(false);
                }}
              >
                {open ? (
                  <Xmark className="size-6" aria-hidden />
                ) : (
                  <Menu className="size-6" aria-hidden />
                )}
              </button>
            </div>
          </div>

          <div className="flex justify-center border-t border-white/10 py-2 sm:hidden">
            <LanguageSwitch tone="white" />
          </div>
        </div>

        {open ? (
          <div
            id="mobile-nav"
            className={clsx(
              "nav-glass nav-glass-sheet pointer-events-auto mt-2 flex flex-col gap-1 rounded-[2.25rem] p-4",
              inlineNav.hide,
            )}
          >
            {renderLinks(
              mobileLink,
              () => {
                setOpen(false);
                setCoursesOpen(false);
              },
              true,
            )}
            <div className="mt-2 px-1 pb-1">
              <ContactButton
                source="mobile_menu"
                variant="accent"
                size="md"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {t("cta")}
              </ContactButton>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
