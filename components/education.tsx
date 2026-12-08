import {education} from "@/lib/data";
import React from "react";

const Education = () => (
  <section className="mt-20 sm:mt-28">
    <h2 className="mb-8 text-center text-3xl font-semibold tracking-tight sm:mb-12 sm:text-5xl">
      Education
    </h2>
    <div className="grid gap-5 sm:grid-cols-2">
      {education.map((edu, i) => (
        <article
          key={edu.degree}
          style={{ "--d": `${0.3 + i * 0.1}s` } as React.CSSProperties}
          className="animate-fade-up flex flex-col justify-between rounded-[2rem] bg-card p-8 sm:p-10">
          <div>
            <p className="text-sm font-semibold text-muted-foreground sm:text-base">
              {edu.date}
            </p>
            <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              {edu.degree}
            </h3>
          </div>
          <p className="mt-6 text-base text-muted-foreground">
            {edu.college}
            <br />
            {edu.location}
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default Education;
