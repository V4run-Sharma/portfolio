import Image from "next/image";
import Link from "next/link";
import {ChevronRight} from "lucide-react";

import me from "@/public/me.webp";
import {resumeUrl} from "@/lib/data";
import {buttonVariants} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import React from "react";

const stack = ["Java", "Spring Boot", "Microservices", "PostgreSQL", "Kafka", "Redis", "MongoDB"];

const d = (delay: number) => ({ "--d": `${delay}s` }) as React.CSSProperties;

const HomeHero = () => (
  <section className="flex flex-col items-center pt-2 text-center sm:pt-4">
    {/* Mobile only: the photo sits above the intro (on larger screens it lives in the Experience card). */}
    <div
      style={d(0)}
      className="animate-fade-up relative mx-auto mb-6 aspect-16/10 w-full max-w-md overflow-hidden rounded-[2rem] @container sm:hidden">
      {/* Oversized and tilted: it always extends past the frame, so the tilt never leaves empty corners. */}
      <div className="absolute inset-x-[-10%] inset-y-[-12%] translate-x-3 rotate-6">
        <Image
          src={me}
          priority
          alt="Varun Sharma"
          sizes="(min-width: 640px) 1px, 130vw"
          className="size-full translate-x-16 translate-y-10 scale-125 object-cover object-[50%_85%]"
        />
      </div>
      <p className="absolute left-[7cqw] top-[4cqw] flex flex-col text-left text-[15cqw] font-bold leading-[0.95] tracking-tight">
        <span className="text-black">Varun</span>
        <span className="text-white [text-shadow:0_2px_16px_rgb(0_0_0/0.4)]">Sharma</span>
      </p>
    </div>
    <p style={d(0.08)} className="animate-fade-up mt-4 hidden text-base font-semibold text-brand sm:block sm:text-lg">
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
      backend products with Java and Spring Boot.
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
    <div
      style={d(0.38)}
      className="animate-fade-up marquee-mask mt-6 w-full max-w-lg overflow-hidden text-sm text-muted-foreground">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 gap-x-8 pr-8 whitespace-nowrap">
            {stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export default HomeHero;
