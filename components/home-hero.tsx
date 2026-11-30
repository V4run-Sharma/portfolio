import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import me from "@/public/me.webp";
import { resumeUrl } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const stack = ["Java", "Spring Boot", "Kafka", "Redis", "MongoDB", "React", "Next.js"];

const d = (delay: number) => ({ "--d": `${delay}s` }) as React.CSSProperties;

const HomeHero = () => (
  <section className="flex flex-col items-center pt-2 text-center sm:pt-4">
    <div
      style={d(0)}
      className="animate-fade-up size-20 overflow-hidden rounded-full shadow-lg ring-1 ring-border">
      <Image
        src={me}
        width={300}
        height={300}
        priority
        alt="Varun Sharma"
        className="size-full object-cover"
      />
    </div>
    <p style={d(0.08)} className="animate-fade-up mt-4 text-base font-semibold text-brand sm:text-lg">
      Varun Sharma
    </p>
    <h1
      style={d(0.14)}
      className="animate-fade-up mt-2 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
      Backend systems.
      <br />
      Built to scale.
    </h1>
    <p
      style={d(0.22)}
      className="animate-fade-up mt-4 max-w-2xl text-lg text-muted-foreground text-pretty sm:text-xl sm:leading-snug">
      Software engineer at Tiket International Network, building resilient APIs and
      full-stack products with Java, Spring Boot and Next.js.
    </p>
    <div
      style={d(0.3)}
      className="animate-fade-up mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
      <Link
          scroll={false}
        href="/projects"
        className={cn(buttonVariants({ size: "lg" }), "h-11 px-6 text-base")}>
        View projects
      </Link>
      <a
        href={resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center text-base text-brand hover:underline">
        Resume
        <ChevronRight className="size-4 transition group-hover:translate-x-0.5" />
      </a>
    </div>
    <ul
      style={d(0.38)}
      className="animate-fade-up mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
      {stack.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  </section>
);

export default HomeHero;
