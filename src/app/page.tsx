import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ProjectsList from "@/components/ProjectsList";
import MarkerHighlight from "@/components/MarkerHighlight";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import { projectsData } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Herald Ago | Product Designer",
  description:
    "Product Designer based in Padua, Italy with 3+ years of international experience and an MSc in IT - Web Communication Design (SDU Denmark). Designing digital products that simplify and improve people's lives.",
  path: "/",
});

export default function HomePage() {
  const featuredProjects = projectsData.slice(0, 3);

  const faqItems = [
    {
      question: "What services does Herald Ago offer?",
      answer:
        "End-to-end digital product design, including user research, user experience and user interface (UX/UI) design, design systems, conversion rate optimization (CRO), A/B testing, and AI-assisted prototyping for web and mobile products.",
    },
    {
      question: "Where does Herald currently work and is he available for freelance projects?",
      answer:
        "Herald is the first Product Designer at Point-out (full-time, remote from Padua, Italy), building an AI-powered Generative Engine Optimization (GEO) and Generative Engine Advertising (GEA) platform. He takes on selected freelance product design projects.",
    },
    {
      question: "What measurable results has Herald delivered?",
      answer:
        "At GoCoCo he lifted onboarding conversion by +1.5% on average and reached a +4.5% all-time record. At naemt.nu an e-commerce and information architecture redesign supported +31% gross profit and +187% net profit YoY. At Sydbank his redesign reduced task completion time by 66%.",
    },
    {
      question: "What tools does Herald use from discovery to launch?",
      answer:
        "Figma for interface design and systems, Microsoft Clarity and Dovetail for user research, Superwall for mobile onboarding and A/B tests, and front-end technologies including React, HTML/CSS, and Claude Code for prototyping and launch workflows.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Hero Section (White surface with rounded bottom border) */}
      <Hero />

      {/* At-a-Glance Summary Block */}
      <section className="w-full rounded-b-[2rem] sm:rounded-b-[3rem] border-b border-border/70 bg-background">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <li className="rounded-2xl border border-border/70 bg-white dark:bg-surface p-5 space-y-1">
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted-fg">
                Current Role
              </span>
              <span className="block font-semibold text-foreground">
                Product Designer at Point-out
              </span>
              <span className="block text-foreground/75 text-xs">
                AI platform for GEO &amp; GEA (Remote)
              </span>
            </li>
            <li className="rounded-2xl border border-border/70 bg-white dark:bg-surface p-5 space-y-1">
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted-fg">
                Focus Areas
              </span>
              <span className="block font-semibold text-foreground">
                UX/UI, Design Systems &amp; CRO
              </span>
              <span className="block text-foreground/75 text-xs">
                Mobile apps, SaaS &amp; analytics workflows
              </span>
            </li>
            <li className="rounded-2xl border border-border/70 bg-white dark:bg-surface p-5 space-y-1">
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted-fg">
                Education &amp; Base
              </span>
              <span className="block font-semibold text-foreground">
                MSc in IT - SDU Denmark
              </span>
              <span className="block text-foreground/75 text-xs">
                Based in Padua, Italy (3+ yrs exp.)
              </span>
            </li>
            <li className="rounded-2xl border border-border/70 bg-white dark:bg-surface p-5 space-y-1">
              <span className="block text-[11px] font-semibold uppercase tracking-widest text-muted-fg">
                Availability
              </span>
              <span className="block font-semibold text-foreground">
                Selected Freelance Projects
              </span>
              <span className="block text-foreground/75 text-xs">
                English (C1), Italian (Native)
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Selected Work (#f8fafc99 background with rounded bottom border) */}
      <section
        id="work"
        className="scroll-mt-20 relative w-full rounded-b-[2rem] sm:rounded-b-[3rem] border-b border-border/70"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-16 sm:pb-24">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-8 sm:mb-12">
            Projects
          </h2>

          <ProjectsList projects={featuredProjects} priorityFirst />

          <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 border-t border-border/60">
            <div className="space-y-1">
              <h3 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Looking for earlier work?
              </h3>
              <p className="text-sm sm:text-base text-foreground/80">
                Browse the full archive including Sydbank, Tutora, and UX documentation.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center justify-center rounded-full border border-border bg-white dark:bg-surface px-7 py-3 text-sm font-medium text-foreground hover:border-foreground/30 transition-colors shrink-0"
            >
              View all projects
            </Link>
          </div>
        </div>
      </section>

      {/* About (White surface with rounded bottom border) */}
      <section
        id="about"
        className="scroll-mt-20 w-full bg-white dark:bg-surface rounded-b-[2rem] sm:rounded-b-[3rem] border-b border-border/70"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-10">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            About
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-4">
              <div className="relative h-56 w-56 sm:h-64 sm:w-64 overflow-hidden rounded-3xl border border-border/80 bg-surface shadow-md">
                <Image
                  src="/assets/profile-pms1FE7T.jpg"
                  alt="Herald Ago"
                  width={320}
                  height={320}
                  quality={90}
                  className="h-full w-full object-cover object-[center_15%]"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                I&apos;m <strong className="font-bold text-foreground">Herald</strong>, 27, born and raised in{" "}
                <MarkerHighlight delay={100}>Padua, Italy</MarkerHighlight>. I earned a{" "}
                <strong className="font-bold text-foreground">Bachelor of Science (BSc)</strong> in{" "}
                <strong className="font-bold text-foreground">Communication</strong> at the{" "}
                <a
                  href="https://www.unife.it/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  University of Ferrara
                </a>
                , then moved to <MarkerHighlight delay={250}>Miami</MarkerHighlight> at 22. Throughout university and my years abroad, I worked as a{" "}
                <MarkerHighlight delay={400}>
                  pizza maker, delivery driver, waiter, dishwasher, and freelancer
                </MarkerHighlight>
                .
              </p>
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                At 24, I moved to Denmark for a{" "}
                <strong className="font-bold text-foreground">Master of Science (MSc) in IT</strong> -{" "}
                <MarkerHighlight delay={550}>Web Communication Design</MarkerHighlight> at the{" "}
                <a
                  href="https://www.sdu.dk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-foreground underline underline-offset-4 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  University of Southern Denmark
                </a>
                . I then spent two years as a{" "}
                <strong className="font-bold text-foreground">user experience and user interface (UX/UI) Designer</strong> at the{" "}
                <MarkerHighlight delay={700}>web agency</MarkerHighlight>{" "}
                <strong className="font-bold text-foreground">naemt.nu</strong> in Odense.
              </p>
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                After Denmark, I joined{" "}
                <strong className="font-bold text-foreground">GoCoCo</strong> in Barcelona as a{" "}
                <strong className="font-bold text-foreground">Product Designer</strong>, designing an artificial intelligence (AI) mobile app for people managing diabetes. I owned the new design system rollout, new-user onboarding, subscription screens (paywalls), and automated steps from design to launch with Claude Code (an AI coding assistant), reaching a +4.5% conversion record.
              </p>
              <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                Today I work remotely from <strong className="font-bold text-foreground">Padua, Italy</strong> as the first{" "}
                <strong className="font-bold text-foreground">Product Designer at Point-out</strong>, partnering with the Chief Technology Officer (CTO) and founders to build analytics workflows and agentic AI experiences for Generative Engine Optimization (GEO) and Generative Engine Advertising (GEA).
              </p>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-border bg-background px-6 py-2.5 text-sm font-medium text-foreground hover:border-foreground/30 transition-colors"
                >
                  View full resume
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Endorsements (#f8fafc99 background with rounded bottom border) */}
      <Testimonials />

      {/* FAQ Section */}
      <section
        id="faq"
        className="scroll-mt-20 w-full rounded-b-[2rem] sm:rounded-b-[3rem] border-b border-border/70 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 space-y-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqItems.map((item) => (
              <details
                key={item.question}
                open
                className="rounded-3xl border border-border/70 bg-white dark:bg-surface p-6 space-y-2"
              >
                <summary className="cursor-pointer font-sans text-base sm:text-lg font-bold text-foreground list-none">
                  {item.question}
                </summary>
                <p className="text-sm sm:text-base text-foreground/85 leading-relaxed pt-1">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section (White surface with rounded bottom border) */}
      <ContactSection />
    </div>
  );
}
