import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ChevronLeft, ExternalLink} from "lucide-react";
import {GithubIcon} from "@/components/icons";

import CodeBlock from "@/components/code-block";
import {buttonVariants} from "@/components/ui/button";
import {getProject, projects} from "@/lib/projects";
import {cn} from "@/lib/utils";
import React from "react";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project
    ? { title: project.title, description: project.tagline }
    : {};
}

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
    {children}
  </h2>
);

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article>
      <Link
          scroll={false}
        href="/projects"
        className="mb-10 inline-flex items-center text-sm font-medium text-brand hover:underline">
        <ChevronLeft className="size-4" />
        All projects
      </Link>

      <header className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold text-muted-foreground sm:text-base">
          {project.tags.slice(0, 3).join(" · ")}
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl">
          {project.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-2xl sm:leading-snug">
          {project.summary}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={project.links.maven}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "h-11 px-6 text-base")}>
            <ExternalLink /> Maven Central
          </a>
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "h-11 px-6 text-base"
            )}>
            <GithubIcon /> Demo app
          </a>
          <a
            href={project.links.source}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "h-11 px-6 text-base"
            )}>
            <GithubIcon /> Source
          </a>
        </div>
      </header>

      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-border sm:grid-cols-4">
        {project.facts.map((f) => (
          <div key={f.label} className="bg-card p-6 text-center">
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd className="mt-1 text-xl font-semibold sm:text-2xl">{f.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mx-auto mt-20 max-w-3xl text-center sm:mt-28">
        <Heading>Why it exists.</Heading>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
          {project.why}
        </p>
      </section>

      <section className="mt-20 sm:mt-28">
        <div className="mb-8 text-center sm:mb-12">
          <Heading>What you get.</Heading>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f.title} className="rounded-[1.5rem] bg-card p-7">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-base text-muted-foreground">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 sm:mt-28">
        <div className="mb-8 text-center sm:mb-12">
          <Heading>Get started.</Heading>
        </div>
        <div className="mx-auto flex max-w-3xl flex-col gap-8">
          {project.install.map((b) => (
            <CodeBlock key={b.title} {...b} />
          ))}
          {project.usage.map((b) => (
            <CodeBlock key={b.title} {...b} />
          ))}
        </div>
      </section>

      <section className="mt-20 sm:mt-28">
        <div className="mb-8 text-center sm:mb-12">
          <Heading>Configuration.</Heading>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            Every property is optional.
          </p>
        </div>
        <div className="mx-auto max-w-3xl overflow-hidden rounded-[1.5rem] bg-card">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-muted-foreground">
                <th scope="col" className="p-4 font-medium">Property</th>
                <th scope="col" className="p-4 font-medium">Default</th>
                <th scope="col" className="hidden p-4 font-medium sm:table-cell">
                  Description
                </th>
              </tr>
            </thead>
            <tbody>
              {project.config.map((c) => (
                <tr key={c.key} className="border-b last:border-0 align-top">
                  <td className="p-4 font-mono text-[13px]">
                    {c.key}
                    <p className="mt-1 font-sans text-sm text-muted-foreground sm:hidden">
                      {c.description}
                    </p>
                  </td>
                  <td className="p-4 font-mono text-[13px]">{c.defaultValue}</td>
                  <td className="hidden p-4 text-muted-foreground sm:table-cell">
                    {c.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-20 sm:mt-28">
        <div className="mb-8 text-center sm:mb-12">
          <Heading>How it works.</Heading>
        </div>
        <ol className="mx-auto flex max-w-3xl flex-col gap-4">
          {project.flow.map((step, i) => (
            <li key={i} className="flex gap-5 rounded-[1.5rem] bg-card p-6">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {i + 1}
              </span>
              <p className="text-base leading-relaxed sm:text-lg">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-20 max-w-3xl sm:mt-28">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Good to know.
        </h2>
        <ul className="mt-5 space-y-3 text-base text-muted-foreground sm:text-lg">
          {project.notes.map((n) => (
            <li key={n} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
