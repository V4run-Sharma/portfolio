import React from "react";
import Image from "next/image";

import quinbayLogo from "@/public/quinbay-logo.webp";
import tiketLogoLight from "@/public/tiket-logo-light.webp";
import tiketLogoDark from "@/public/tiket-logo-dark.webp";

const quinbayIcon = React.createElement(Image, {
  src: quinbayLogo,
  alt: "Quinbay Technologies logo",
  width: 48,
  height: 48,
  className: "h-full w-full object-contain bg-white",
});

export const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
] as const;

export const education = [
  {
    degree: "Bachelor of Computer Science and Engineering (CGPA: 8.33)",
    college: "Rajasthan Technical University",
    location: "Kota, Rajasthan",
    date: "Nov 2021 - Aug 2025",
  },
  {
    degree: "Senior Secondary Education (Percentage: 92.40%)",
    college: "The Creative Brain Academy",
    location: "Rajsamand, Rajasthan",
    date: "Apr 2019 - Jun 2020",
  },
];

export const experiencesData = [
  {
    title: "SOFTWARE DEVELOPMENT ENGINEER",
    company: "Tiket International Network",
    product: "blibli.com",
    productHref: "https://www.blibli.com/",
    logo: {
      light: tiketLogoLight,
      dark: tiketLogoDark,
      alt: "tiket.com logo",
    },
    note: "Same team since Jan 2026; my employer changed from Quinbay to Tiket in Feb 2026, when Tiket acquired Quinbay.",
    location: "Bengaluru, Karnataka (On-site)",
    date: "Feb 2026 - Present",
    icon: null,
    teams: [
      {
        name: "Shipping platform",
        link: { label: "Blibli operations", href: "https://about.blibli.com/en/business/our-operation" },
        date: "Jan 2026 - Present",
        stack: ["Spring Boot", "Kafka", "MongoDB", "Vue.js"],
        highlights: [
          "Designed and implemented a Kafka-driven MongoDB cleanup pipeline, deleting data for ~95,000 sellers and reclaiming ~120 GB of storage.",
          "Optimized high-volume batch deletion workflows, reducing service impact and improving processing efficiency by ~40%.",
          "Improved backend reliability by implementing failure handling and retry mechanisms for asynchronous jobs, reducing manual intervention by ~30%.",
          "Rebuilt the seller shipping-settings experience end to end (APIs and UI): courier and delivery options configurable per store and per product, SKU-level inclusion/exclusion rules, and a full change history, with existing data migrated without disrupting live orders.",
          "Fixed a delivery-estimate bug where serviceability buffers ignored the destination province, and added automated regression tests; the owning service now handles ~27 req/s in production at a 0% error rate.",
          "Fixed null-pointer defects across 5 microservices and coordinated regression testing with dependent teams; also resolved 6 UI and data-integrity bugs in a seller promotion flow during a bug-bash.",
          "Upgraded services to Spring Boot 4 and Java 25 to patch known security vulnerabilities, and moved hardcoded secrets into a secrets manager.",
          "Built AI-assisted workflows for PR review, integration-test generation and automation scripting, supported peak sales events (Ramadan, 11.11) and production releases.",
        ],
      },
    ],
  },
  {
    title: "SOFTWARE DEVELOPMENT ENGINEER",
    company: "Quinbay Technologies",
    product: "blibli.com",
    productHref: "https://www.blibli.com/",
    note: null,
    location: "Bengaluru, Karnataka (On-site)",
    date: "Mar 2025 - Feb 2026",
    icon: quinbayIcon,
    teams: [
      {
        name: "Point of sale (PoS)",
        link: { label: "Blibli PoS operations", href: "https://blibli.onelink.me/GNtk/5b2g8cxk" },
        date: "Mar 2025 - Jan 2026",
        stack: ["Android", "Jetpack Compose", "Spring Boot"],
        highlights: [
          "Designed resilient API contracts for complex payment flows (QRIS, Installments), improving error handling and data consistency.",
          "Implemented feature flags and persistence logic to enable safer rollouts and A/B testing for registration flows.",
          "Built features in the native Android point-of-sale app (Jetpack Compose), including warehouse delivery, pre-orders for unregistered customers, and receipt emails autofilled for registered customers.",
          "Owned release quality for the app: regression and automation suites, rollout support across multiple releases, and code walkthroughs for new team members.",
        ],
      },
    ],
  },
  {
    title: "SOFTWARE DEVELOPMENT ENGINEER INTERN",
    company: "Quinbay Technologies",
    product: "blibli.com",
    productHref: "https://www.blibli.com/",
    note: null,
    location: "Bengaluru, Karnataka (On-site)",
    date: "Aug 2024 - Mar 2025",
    icon: quinbayIcon,
    teams: [
      {
        name: "Point of sale (PoS)",
        link: { label: "Blibli PoS operations", href: "https://blibli.onelink.me/GNtk/5b2g8cxk" },
        date: "Dec 2024 - Mar 2025",
        stack: ["Android", "Jetpack Compose"],
        highlights: [
          "Resolved 5+ critical issues across APIs and UI, ensuring accurate data flow and enhancing system stability.",
        ],
      },
      {
        name: "B2B",
        link: { label: "Blibli Business", href: "https://business.blibli.com/" },
        date: "Aug 2024 - Dec 2024",
        stack: ["Spring Boot", "Vue.js"],
        highlights: [
          "Assisted in upgrading 3 microservices to Java 21 and Spring Boot 3, reducing Jenkins CI/CD build times by 65% and improving deployment efficiency by 30%.",
          "Delivered 3+ new features and fixed UI inconsistencies using Vue.js 3 to streamline the user experience.",
          "Collaborated with 3+ cross-functional teams to standardize code practices and drive root cause analysis for recurring issues.",
        ],
      },
    ],
  },
] as const;

export const skillsData = [
  "Java",
  "Kotlin",
  "JavaScript",
  "MySQL",
  "PostgreSQL",
  "Spring Boot",
  "Kafka",
  "Redis",
  "MongoDB",
] as const;

export const email = "sharmavarun.1912@gmail.com";

export const socials = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/varunsharmao2",
  },
  {
    name: "GitHub",
    href: "https://github.com/V4run-Sharma",
  },
  {
    name: "X",
    href: "https://twitter.com/V4runSharma",
  },
] as const;

// Redirects to the current resume (see next.config.mjs).
export const resumeUrl = "/resume";
