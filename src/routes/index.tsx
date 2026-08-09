import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Impact } from "@/components/site/Impact";
import { CaseStudies } from "@/components/site/CaseStudies";
import { IncidentPlatform } from "@/components/site/IncidentPlatform";
import { PlatformBot } from "@/components/site/PlatformBot";
import { Experience } from "@/components/site/Experience";
import { Stack } from "@/components/site/Stack";
import { Certifications } from "@/components/site/Certifications";
import { SdkAndEducation } from "@/components/site/SdkSection";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Marquee, ScrollProgress, SmoothScroll, Spotlight } from "@/components/site/effects";
import { profile } from "@/lib/portfolio-data";

const title = "Rajeev Singh Jadon — DevOps & Site Reliability Engineer";
const description =
  "Platform engineer building cloud-native infrastructure: 5 EKS clusters, zero-downtime migrations, an 86% observability cost cut, and AI tooling on AWS Bedrock.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.title,
          email: `mailto:${profile.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Nagda", addressCountry: "IN" },
          sameAs: [profile.linkedin, profile.github],
          alumniOf: { "@type": "CollegeOrUniversity", name: "AITR, Indore" },
          knowsAbout: [
            "Kubernetes",
            "Amazon EKS",
            "Terraform",
            "Site Reliability Engineering",
            "Observability",
            "AWS Bedrock",
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SmoothScroll />
      <ScrollProgress />
      <Spotlight />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Impact />
        <Marquee
          items={[
            "Amazon EKS",
            "Terraform",
            "GitLab CI",
            "Prometheus",
            "Loki",
            "Tempo",
            "Grafana",
            "AWS Bedrock",
            "PostgreSQL",
            "Python",
            "Lambda",
            "Kubernetes",
          ]}
        />
        <CaseStudies />
        <IncidentPlatform />
        <PlatformBot />
        <Experience />
        <Stack />
        <Certifications />
        <SdkAndEducation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
