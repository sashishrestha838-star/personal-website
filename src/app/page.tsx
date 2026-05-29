import { Footer } from "@/components/Footer";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { Navbar } from "@/components/Navbar";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { ProcessBenefits } from "@/components/sections/ProcessBenefits";
import { Results } from "@/components/sections/Results";
import { Services } from "@/components/sections/Services";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    areaServed: "Worldwide",
    serviceType: [
      "Meta Ads Management",
      "Lead Generation Funnels",
      "Retargeting Campaigns",
      "Conversion Optimization",
    ],
    sameAs: [siteConfig.social.linkedin, siteConfig.social.instagram],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Services />
        <Results />
        <CaseStudies />
        <TestimonialCarousel />
        <ProcessBenefits />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  );
}
