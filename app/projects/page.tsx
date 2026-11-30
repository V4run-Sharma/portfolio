import type { Metadata } from "next";

import PageHeader from "@/components/page-header";
import Projects from "@/components/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've built."
        description="Open-source Spring Boot starters, published on Maven Central."
      />
      <Projects />
    </>
  );
}
