"use client";

// app/[locale]/homepage02/page.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import BackgroundVideo from "../HomeShared/BackgroundVideo";
import ContactModal from "../ContactModal";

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
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const searchParams = useSearchParams();

  const { country } = useCountry();

  // Check if user was redirected from contact page
  useEffect(() => {
    const openContact = searchParams.get('openContact');
    // console.log('Open contact parameter:', openContact);
    
    if (openContact === 'true') {
      // console.log('Opening contact modal');
      setIsContactModalOpen(true);
      // Clean up the URL by removing the query parameter
      const url = new URL(window.location);
      url.searchParams.delete('openContact');
      window.history.replaceState({}, '', url);
    }
  }, [searchParams]);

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
        <div className="w-full max-w-[2190px] px-8 xl:px-[135px]">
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
          <SolutionCards cards={fields.solutionCards || []} />
        </div>
        <div className="block md:hidden">
          <SolutionCardsMobile cards={fields.solutionCards || []} />
        </div>
      </section>

      {/* AWS Section */}
      <section className="relative z-10 min-h-full md:min-h-[75vh] flex items-center justify-center text-white overflow-hidden">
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
          <Accelerator 
            items={fields.acceleratorItems} 
            heading={fields.acceleratorHeading} 
          />
        </div>
        <div className="block md:hidden">
          <AcceleratorMobile 
            items={fields.acceleratorItems} 
            heading={fields.acceleratorHeading} 
          />
        </div>
      </section>

      {/* Solutions + Trusted Brands (keeps white bg wrapper) */}
      <section className="relative z-20 w-full bg-white text-black overflow-hidden">
        {/* SWITCH VIDEO BETWEEN SOLUTIONS TRUSTED AND AWARDS */}
        <div id="video-switch" className="h-px w-px overflow-hidden" />
        <div className="max-w-[1920px] mx-auto px-6 sm:px-12 md:px-16 py-20">
          <div className="hidden md:block">
            <SolutionTrusted
              solutionsHeading={fields.solutionsHeading}
              solutionsSectionData={fields.solutionList || []}
              trustedBrandsHeading={fields.trustedBrandsHeading}
              trustedBrandSectionData={fields.trustedBrandsLogoList || []}
            />
          </div>
          <div className="block md:hidden">
            <SolutionTrustedMobile
              solutionsHeading={fields.solutionsHeading}
              solutionsSectionData={fields.solutionList || []}
              trustedBrandsHeading={fields.trustedBrandsHeading}
              trustedBrandSectionData={fields.trustedBrandsLogoList || []}
            />
          </div>
        </div>
      </section>

      {/* Award Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          <AwardSection 
            heading={fields.awardHeading}
            subheading={fields.awardSubheading}
            ctaLabel={fields.awardCtaLabel}
            logo={fields.awardLogo}
          />
        </div>
        <div className="block md:hidden">
          <AwardSectionMobile 
            heading={fields.awardHeading}
            subheading={fields.awardSubheading}
            ctaLabel={fields.awardCtaLabel}
            logo={fields.awardLogo}
          />
        </div>
      </section>

      {/* Unique Approach Section */}
      <section className="relative z-10 min-h-[75vh] flex items-center justify-center text-white">
        <div className="hidden md:block">
          <UniqueApproach 
            heading={fields.uniqueApproachHeading}
            subheading={fields.uniqueApproachSubheading}
            cards={fields.uniqueApproachCards || []}
          />
        </div>
        <div className="block md:hidden">
          <UniqueApproachMobile 
            heading={fields.uniqueApproachHeading}
            subheading={fields.uniqueApproachSubheading}
            cards={fields.uniqueApproachCards || []}
          />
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

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </main>
  );
}