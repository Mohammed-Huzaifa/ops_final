// app/[locale]/homepage02/page.jsx
import BackgroundVideo from "../../../components/HomeShared/BackgroundVideo";
import Hero from "../../../components/Home02/Hero";
import SolutionCards from "../../../components/Home02/SolutionCards";
import AWS from "../../../components/Home02/AWS"; 
import Accelerator from "../../../components/Home02/Accelerator"; 
import SolutionTrusted from "../../../components/Home02/SolutionTrusted";
import AwardSection from "../../../components/Home02/AwardSection";
import UniqueApproach from "../../../components/Home02/UniqueApproach";
import CtaSection from "../../../components/Home02/CtaSection";

export default function HomePage02({ page }) {
  const fields = page?.fields || {};

  return (
    <main className="relative w-full">
      {/* Background video (sticky across sections) */}
      <BackgroundVideo />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center">
        {fields.hero?.fields && <Hero {...fields.hero.fields} />}
      </section>

      {/* Solution Cards Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center text-white">
        <SolutionCards cards={fields.solutionCardsSection?.fields?.cards || []} />
      </section>

      {/* AWS Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center text-white">
        <AWS awsData={fields.awsSection?.fields} />
      </section>

      {/* Accelerator Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center text-white">
        <Accelerator data={fields.acceleratorSection?.fields} />
      </section>

      {/* Solutions + Trusted Brands */}
      <section className="relative z-20 w-full bg-white text-black">
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 md:px-16 py-20">
          <SolutionTrusted
            solutionsSectionData={fields.solutionSection?.fields}
            trustedBrandSectionData={fields.trustedBrandSection?.fields}
          />
        </div>
      </section>

      {/* Award Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center text-white">
        <AwardSection awardData={fields.awardSection?.fields} /> 
      </section>

      {/* Unique Approach Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center text-white">
        <UniqueApproach data={fields.uniqueApproach.fields} />
      </section>

      {/* CTA Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center text-white">
        <CtaSection data={fields.ctaSection?.fields} />
      </section>
    </main>
  );
}
