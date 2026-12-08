import Link from "next/link";
import {ChevronRight} from "lucide-react";

import {projects} from "@/lib/projects";
import React from "react";

const LinkItem = ({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) => {
  const className =
    "group inline-flex items-center text-sm font-medium text-brand hover:underline";
  const chevron = (
    <ChevronRight className="size-4 transition group-hover:translate-x-0.5" />
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {chevron}
    </a>
  ) : (
    <Link scroll={false} href={href} className={className}>
      {children}
      {chevron}
    </Link>
  );
};

const Projects = () => (
  <section className="grid gap-5 md:grid-cols-2">
    {projects.map((project, i) => (
      <article
        key={project.slug}
        style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
        className="animate-fade-up flex flex-col overflow-hidden rounded-[2rem] bg-card pt-8 sm:pt-10">
        <div className="mx-auto max-w-xl px-6 text-center">
          <p className="text-sm font-semibold text-muted-foreground sm:text-base">
            {project.tags.slice(0, 3).join(" · ")}
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground text-pretty">
            {project.tagline}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
            <LinkItem href={`/projects/${project.slug}`}>Learn more</LinkItem>
            <LinkItem href={project.links.maven} external>
              Maven Central
            </LinkItem>
            <LinkItem href={project.links.demo} external>
              Demo app
            </LinkItem>
            <LinkItem href={project.links.source} external>
              Source
            </LinkItem>
          </div>
        </div>
        <div className="mt-8 w-full flex-1 px-6">
          <pre
            aria-hidden
            className="h-full overflow-hidden rounded-t-2xl border border-b-0 bg-background p-4 font-mono text-xs leading-relaxed shadow-2xl">
            <code>{project.teaser}</code>
          </pre>
        </div>
      </article>
    ))}
  </section>
);

export default Projects;
