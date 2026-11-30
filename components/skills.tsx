import { skillsData } from "@/lib/data";

const Skills = () => (
  <section className="mt-16 rounded-[2rem] bg-card p-8 text-center sm:mt-24 sm:p-14">
    <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
      The toolbox.
    </h2>
    <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2.5 sm:gap-3">
      {skillsData.map((skill) => (
        <li
          key={skill}
          className="rounded-full bg-background px-4 py-2 text-sm font-medium ring-1 ring-border sm:text-base">
          {skill}
        </li>
      ))}
    </ul>
  </section>
);

export default Skills;
