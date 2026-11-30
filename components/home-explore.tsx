import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

const tiles = [
  {
    href: "/experience",
    eyebrow: "Experience",
    title: "Reliable Shipping systems at scale.",
    text: "Logistics, payments and data pipelines for blibli.com.",
    className: "sm:col-span-2 bg-foreground text-background",
    muted: "text-background/70",
    dark: true,
  },
  {
    href: "/projects",
    eyebrow: "Projects",
    title: "Things I've built.",
    text: "Open-source Spring Boot starters on Maven Central.",
  },
  {
    href: "/about",
    eyebrow: "About",
    title: "Backend first.",
    text: "Background, skills and the tools I reach for.",
  },
  {
    href: "/contact",
    eyebrow: "Contact",
    title: "Let's talk.",
    text: "Have something in mind? I'd love to hear about it.",
    className: "sm:col-span-2",
  },
];

const HomeExplore = () => (
  <section className="mt-10 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
    {tiles.map((t, i) => (
      <div
        key={t.href}
        style={{ "--d": `${0.4 + i * 0.08}s` } as React.CSSProperties}
        className={cn("animate-fade-up", t.className?.includes("col-span-2") && "sm:col-span-2")}>
        <Link
          scroll={false}
          href={t.href}
          className={cn(
            "group flex min-h-64 flex-col justify-between rounded-[2rem] bg-card p-8 transition-transform duration-500 hover:scale-[1.01] sm:min-h-72 sm:p-10",
            t.className
          )}>
          <div>
            <p
              className={cn(
                "text-sm font-semibold sm:text-base",
                t.dark ? "text-background/70" : "text-muted-foreground"
              )}>
              {t.eyebrow}
            </p>
            <h2 className="mt-2 max-w-md text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
              {t.title}
            </h2>
            <p className={cn("mt-3 max-w-md text-base sm:text-lg", t.dark ? t.muted : "text-muted-foreground")}>
              {t.text}
            </p>
          </div>
          <span
            className={cn(
              "mt-8 inline-flex items-center text-base font-medium",
              t.dark ? "text-[#2997ff] dark:text-[#0066cc]" : "text-brand"
            )}>
            Learn more
            <ChevronRight className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    ))}
  </section>
);

export default HomeExplore;
