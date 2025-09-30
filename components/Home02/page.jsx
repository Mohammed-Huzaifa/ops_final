"use client";

// app/[locale]/homepage02/page.jsx
import BackgroundVideo from "../HomeShared/BackgroundVideo";

// Desktop components
import Hero from "../../components/Home02/Hero";
import SolutionCards from "../../components/Home02/SolutionCards";
import AWS from "../../components/Home02/AWS";
import Accelerator from "../../components/Home02/Accelerator";
import SolutionTrusted from "../../components/Home02/SolutionTrusted";
import AwardSection from "../../components/Home02/AwardSection";
import UniqueApproach from "../../components/Home02/UniqueApproach";
import CtaSection from "../../components/Home02/CtaSection";

// Mobile components (same props as desktop)
import HeroMobile from "../../components/Home02/mobile/Hero.mobile";
import SolutionCardsMobile from "../../components/Home02/mobile/SolutionCards.mobile";
import AWSMobile from "../../components/Home02/mobile/AWS.mobile";
import AcceleratorMobile from "../../components/Home02/mobile/Accelerator.mobile";
import SolutionTrustedMobile from "../../components/Home02/mobile/SolutionTrusted.mobile";
import AwardSectionMobile from "../../components/Home02/mobile/AwardSection";
import UniqueApproachMobile from "../../components/Home02/mobile/UniqueApproach.mobile";
import CtaSectionMobile from "../../components/Home02/mobile/CtaSection.mobile";
import { useCountry } from "../../contexts/CountryContext";

export default function HomePage02({ page }) {
  const fields = page?.fields || {};

  const { country } = useCountry();

  return (
    <main
      className="relative w-full"
      style={{
        fontFamily: "TestSohne, sans-serif",
      }}
    >
      {/* Background video (sticky across sections) */}
      <BackgroundVideo />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-[2190px] px-4 xl:px-[135px]">
          <div className="hidden md:block">
            {fields.hero?.fields && <Hero {...fields.hero.fields} />}
          </div>
          <div className="block md:hidden ">
            {fields.hero?.fields && <HeroMobile {...fields.hero.fields} />}
          </div>
        </div>
      </section>

      {/* Solution Cards Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          <SolutionCards
            cards={fields.solutionCardsSection?.fields?.cards || []}
          />
        </div>
        <div className="block md:hidden">
          <SolutionCardsMobile
            cards={fields.solutionCardsSection?.fields?.cards || []}
          />
        </div>
      </section>

      {/* AWS Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white overflow-hidden">
        <div className="hidden md:block">
          <AWS awsData={fields.awsSection?.fields} />
        </div>
        <div className="block md:hidden">
          <AWSMobile awsData={fields.awsSection?.fields} />
        </div>
      </section>

      {/* Accelerator Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white overflow-hidden">
        <div className="hidden md:block">
          <Accelerator data={fields.acceleratorSection?.fields} />
        </div>
        <div className="block md:hidden">
          <AcceleratorMobile data={fields.acceleratorSection?.fields} />
        </div>
      </section>

      {/* Solutions + Trusted Brands (keeps white bg wrapper) */}
      <section className="relative z-20 w-full bg-white text-black overflow-hidden">
        {/* SWITCH VIDEO BETWEEN SOLUTIONS TRUSTED AND AWARDS */}
        <div id="video-switch" className="h-px w-px overflow-hidden" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 md:px-16 py-20">
          <div className="hidden md:block">
            <SolutionTrusted
              solutionsSectionData={fields.solutionSection?.fields}
              trustedBrandSectionData={fields.trustedBrandSection?.fields}
            />
          </div>
          <div className="block md:hidden">
            <SolutionTrustedMobile
              solutionsSectionData={fields.solutionSection?.fields}
              trustedBrandSectionData={fields.trustedBrandSection?.fields}
            />
          </div>
        </div>
      </section>

      {/* Award Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          <AwardSection awardData={fields.awardSection?.fields} />
        </div>
        <div className="block md:hidden">
          <AwardSectionMobile awardData={fields.awardSection?.fields} />
        </div>
      </section>

      {/* Unique Approach Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          {fields.uniqueApproach?.fields && (
            <UniqueApproach data={fields.uniqueApproach.fields} />
          )}
        </div>
        <div className="block md:hidden">
          {fields.uniqueApproach?.fields && (
            <UniqueApproachMobile data={fields.uniqueApproach.fields} />
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          <CtaSection data={fields.ctaSection?.fields} />
        </div>
        <div className="block md:hidden">
          <CtaSectionMobile data={fields.ctaSection?.fields} />
        </div>
      </section>
    </main>
  );
}
