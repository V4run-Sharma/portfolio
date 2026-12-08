import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import me from "@/public/me.webp";
import { cn } from "@/lib/utils";

const tiles = [
  {
    href: "/experience",
    eyebrow: "Experience",
    title: "Reliable Shipping systems at scale.",
    text: "Logistics, payments and data pipelines for blibli.com.",
    className: "sm:col-span-2 sm:min-h-[26rem] bg-foreground text-background",
    muted: "text-background/70",
    dark: true,
    photo: true,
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

const Tile = ({ t, i }: { t: (typeof tiles)[number]; i: number }) => (
  <div
    style={{ "--d": `${0.4 + i * 0.08}s` } as React.CSSProperties}
    className={cn("animate-fade-up", t.className?.includes("col-span-2") && "sm:col-span-2")}>
    <Link
      scroll={false}
      href={t.href}
      className={cn(
        "group relative flex min-h-64 flex-col justify-between rounded-[2rem] bg-card p-8 transition-transform duration-500 hover:scale-[1.01] sm:min-h-72 sm:p-10",
        "photo" in t && "overflow-hidden",
        t.className
      )}>
      {"photo" in t && (
        <div className="card-photo-mask pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 sm:block">
          <Image
            src={me}
            alt="Varun Sharma"
            priority
            sizes="(min-width: 640px) 480px, 60vw"
            className="size-full rotate-6 -translate-x-10 translate-y-12 scale-[1.8] object-cover object-bottom"
          />
        </div>
      )}
      <div className="relative">
        <p
          className={cn(
            "text-sm font-semibold sm:text-base",
            "dark" in t && t.dark ? "text-background/70" : "text-muted-foreground"
          )}>
          {t.eyebrow}
        </p>
        <h2 className="mt-2 max-w-md text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
          {t.title}
        </h2>
        <p className={cn("mt-3 max-w-md text-base sm:text-lg", "muted" in t ? t.muted : "text-muted-foreground")}>
          {t.text}
        </p>
      </div>
      <span
        className={cn(
          "relative mt-8 inline-flex items-center text-base font-medium",
          "dark" in t && t.dark ? "text-[#2997ff] dark:text-[#0066cc]" : "text-brand"
        )}>
        Learn more
        <ChevronRight className="size-4 transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  </div>
);

/** The large dark tile, shown directly under the hero. */
export const HomeFeatured = () => (
  <section className="mt-10">
    <Tile t={tiles[0]} i={0} />
  </section>
);

const HomeExplore = () => (
  <section className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5">
    {tiles.slice(1).map((t, i) => (
      <Tile key={t.href} t={t} i={i + 1} />
    ))}
  </section>
);

export default HomeExplore;
