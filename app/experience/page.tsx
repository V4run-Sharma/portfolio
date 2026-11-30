import type { Metadata } from "next";

import PageHeader from "@/components/page-header";
import Experience from "@/components/experience";
import Education from "@/components/education";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Where I've worked."
        description="Backend and full-stack work across three domains: Shipping, Point of Sale and B2B."
      />
      <Experience />
      <Education />
    </>
  );
}
