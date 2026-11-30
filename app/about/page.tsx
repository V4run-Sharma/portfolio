import type { Metadata } from "next";

import PageHeader from "@/components/page-header";
import Skills from "@/components/skills";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Backend first. Full-stack when it matters."
        description="I am a software engineer focused on backend development with Java, Spring Boot, Kafka, Redis, and MongoDB. I enjoy solving reliability and scale problems while keeping user experience and product quality strong."
      />
      <Skills />
    </>
  );
}
