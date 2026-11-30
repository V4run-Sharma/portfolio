import type { Metadata } from "next";

import PageHeader from "@/components/page-header";
import Contact from "@/components/contact";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        description="Reach out directly by email or use the form below."
      />
      <Contact />
    </>
  );
}
