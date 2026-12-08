import Image from "next/image";
import Link from "next/link";
import {BriefcaseBusiness, Code, Layers, Mail, Plus} from "lucide-react";

import me from "@/public/me.webp";
import {cn} from "@/lib/utils";
import React from "react";

const tiles = [
  {
    href: "/experience",
    icon: BriefcaseBusiness,
    title: "Reliable Shipping systems at scale.",
    text: "Logistics, payments and data pipelines for blibli.com.",
    className: "sm:col-span-2 sm:min-h-[26rem] bg-foreground text-background",
    muted: "text-background/70",
    dark: true,
    photo: true,
  },
  {
    href: "/projects",
    icon: Code,
    title: "Things I've built.",
    text: "Open-source Spring Boot starters on Maven Central.",
  },
  {
    href: "/about",
    icon: Layers,
    title: "My stack.",
    text: "Background, skills and the tools I reach for.",
  },
  {
    href: "/contact",
    icon: Mail,
    title: "Here's how to find me.",
    text: "Have something in mind? I'd love to hear about it.",
    className: "sm:col-span-2",
  },
];

const Tile = ({ t, i }: { t: (typeof tiles)[number]; i: number }) => (
  <div
    style={{ "--d": `${0.4 + i * 0.08}s` } as React.CSSProperties}
    className={cn("animate-fade-up flex", t.className?.includes("col-span-2") && "sm:col-span-2")}>
    <Link
      scroll={false}
      href={t.href}
      className={cn(
        "group relative flex flex-1 min-h-64 flex-col gap-8 rounded-[2rem] bg-card p-8 transition-transform duration-500 hover:scale-[1.01] sm:min-h-72 sm:gap-10 sm:p-10",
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
            className="size-full rotate-6 -translate-x-2 translate-y-12 scale-[1.8] object-cover object-bottom"
          />
        </div>
      )}
      <t.icon className="relative size-10 sm:size-11" strokeWidth={1.5} aria-hidden />
      <div className="relative pb-14">
        <h2 className="-mt-4 max-w-md text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 max-w-sm text-lg leading-snug sm:text-xl">{t.text}</p>
      </div>
      <span
        aria-hidden
        className={cn(
          "absolute bottom-6 right-6 flex size-9 items-center justify-center rounded-full transition group-hover:scale-110 sm:bottom-8 sm:right-8",
          "dark" in t && t.dark ? "bg-background/90 text-foreground" : "bg-foreground/90 text-background"
        )}>
        <Plus className="size-5" strokeWidth={2.5} />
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
