"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useMemo } from "react";

export default function UniqueApproachMobile({ heading, subheading, cards }) {
  const items = useMemo(
    () => (Array.isArray(cards) ? cards.map((c) => (c?.fields ? c.fields : c)) : []),
    [cards]
  );

  if (!items.length) return null;

  const CardMobile = ({ it }) => {
    const iconUrl = it?.icon?.fields?.file?.url ? `https:${it.icon.fields.file.url}` : null;
    return (
      <div className="group card relative card-hover rounded-2xl ml-0 w-full max-w-[625px]">
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none hover-gradient"
          style={{
            background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
            zIndex: 1,
            opacity: 0,
            transition: "opacity 0.3s ease-in-out",
          }}
        />
        
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
            padding: '1px',
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: 'xor',
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: 'xor',
            zIndex: 2
          }}
        />
        
        <article className="relative rounded-2xl bg-black/50 shadow p-6 xl:p-8 flex items-start gap-6 xl:gap-10 w-full max-w-[625px] h-full lg:h-[250px]">
          <div className="flex items-start gap-6 xl:gap-10 w-full relative z-10">
            {iconUrl && (
              <div>
                <img 
                  src={iconUrl} 
                  alt={it?.title || "icon"} 
                  className="w-[36px] h-[36px] xl:w-[45px] xl:h-[45px] object-contain shrink-0" 
                />
              </div>
            )}
            <div className="w-full xl:w-[440px] max-w-full flex flex-col items-start gap-4 xl:gap-6">
              <h3 
                className="text-[24px] leading-[135%] font-light" 
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {it?.title}
              </h3>
              <div 
                className="text-[16px] leading-[24px] xl:text-[16px] xl:leading-[150%] text-white [&_p]:m-0 font-[300]" 
                style={{ fontFamily: "TestSohne, sans-serif" }}
              >
                {it?.subtitle && documentToReactComponents(it.subtitle)}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  };

  return (
    <section className="relative w-full text-white py-16">
      <style jsx>{`
        .card-hover:hover .hover-gradient {
          opacity: 0.3 !important;
        }
        .hover-gradient {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
      `}</style>
      
      <div className="mx-auto w-full max-w-[490px] px-8">
        {/* Header */}
        <div className="pb-8">
          {heading && (
            <h2
              className="text-[28px] leading-[34px] font-light pb-2"
              style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
            >
              {heading}
            </h2>
          )}
          {subheading && (
            <div
              className="mt-3 text-[16px] leading-[22px] font-normal max-w-full"
              style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
            >
              {documentToReactComponents(subheading)}
            </div>
          )}
        </div>

        {/* Cards stacked vertically */}
        <div className="space-y-6">
          {items.map((item, index) => (
            <CardMobile key={index} it={item} />
          ))}
        </div>
      </div>
    </section>
  );
}