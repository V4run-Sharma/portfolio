import Image from "next/image";
import {ArrowUpRight} from "lucide-react";

import {experiencesData} from "@/lib/data";
import React from "react";

const titleCase = (s: string) =>
  s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

const Experience = () => (
  <section className="flex flex-col gap-5">
    {experiencesData.map((exp, i) => (
      <article
        key={i}
        style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
        className="animate-fade-up rounded-[2rem] bg-card p-8 sm:p-14">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
          {"logo" in exp ? (
            <span className="shrink-0 overflow-hidden rounded-lg border bg-background">
              <Image
                src={exp.logo.light}
                alt={exp.logo.alt}
                className="h-7 w-auto dark:hidden"
              />
              <Image
                src={exp.logo.dark}
                alt={exp.logo.alt}
                className="hidden h-7 w-auto"
              />
            </span>
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white text-sm font-semibold">
              {exp.icon}
            </span>
          )}
          <p className="text-sm font-semibold text-muted-foreground sm:text-base">
            {exp.company} · {exp.date}
          </p>
          <a
            href={exp.productHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-background px-2.5 py-0.5 text-xs font-medium ring-1 ring-border transition hover:ring-brand">
            <span className="text-muted-foreground">Product</span>
            <span className="font-semibold text-brand">{exp.product}</span>
            <ArrowUpRight className="size-3 text-brand transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
        <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
          {titleCase(exp.title)}
        </h2>
        <p className="mt-2 text-base text-muted-foreground sm:text-lg">
          {exp.location}
        </p>
        {exp.note ? (
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            {exp.note}
          </p>
        ) : null}

        <div className="mt-10 flex flex-col gap-10">
          {exp.teams.map((team) => (
            <section key={team.name} aria-label={`${team.name} team`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t pt-6">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {team.name}
                </h3>
                <p className="text-sm text-muted-foreground sm:text-base">
                  {team.date}
                </p>
              </div>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span>{team.stack.join(" · ")}</span>
                <a
                  href={team.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center font-medium text-brand hover:underline">
                  {team.link.label}
                  <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </p>
              <ul className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed sm:text-lg">
                {team.highlights.map((h, j) => (
                  <li key={j} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    ))}
  </section>
);

export default Experience;
