"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

export default function UniqueApproach({ data }) {
  if (!data) return null;

  // DO NOT CHANGE FIELD NAMES
  const { heading, subheading, cards } = data;

  const items = Array.isArray(cards)
    ? cards.map((c) => (c?.fields ? c.fields : c))
    : [];

  return (
    // keep overflow-x-hidden local so this section never widens the page
    <section id="unique-approach-section" className="relative w-full overflow-x-hidden py-20 text-white">
      <div className="mx-auto w-full max-w-[1428px] px-6 md:px-12 grid grid-cols-1 md:grid-cols-[625px_minmax(0,1fr)] gap-10">
        {/* LEFT — stay centered, sticky ONLY within this section (no 'fixed') */}
        <div className="relative">
          <div className="md:sticky md:top-1/2 md:-translate-y-1/2 self-center">
            {heading && (
              <h2 className="w-[625px] max-w-full text-[60px] leading-[68px] font-light tracking-[-0.01em] break-words">
                {heading}
              </h2>
            )}
            {subheading && (
              <div className="mt-6 w-[525px] max-w-full text-[24px] leading-[34px] text-white/90 [&_p]:m-0 [&_strong]:font-semibold">
                {documentToReactComponents(subheading)}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — each card gets its own viewport-height step; the card itself is sticky/centered */}
        <div className="relative hidden md:block">
          {items.map((it, idx) => {
            const iconUrl = it?.icon?.fields?.file?.url
              ? `https:${it.icon.fields.file.url}`
              : null;

            return (
              // Each step provides scroll height for a smooth handoff
              <div key={idx} className="relative h-[100vh]">
                <article
                  className={[
                    "sticky top-1/2 -translate-y-1/2",
                    "w-full max-w-[591px]",
                    "rounded-2xl border border-white/10 bg-black/50",
                    "shadow-[inset_5px_5px_8px_rgba(0,0,0,0.05)]",
                    "p-8 flex items-start gap-10",
                  ].join(" ")}
                >
                  {/* Icon */}
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt={it?.title || "icon"}
                      className="w-[45px] h-[45px] object-contain shrink-0"
                    />
                  )}

                  {/* Title + Subtitle */}
                  <div className="w-[440px] max-w-full flex flex-col items-start gap-6">
                    <h3 className="text-[32px] leading-[46px] font-light">{it?.title}</h3>
                    <div className="text-[18px] leading-[26px] text-white/90 [&_p]:m-0">
                      {it?.subtitle && documentToReactComponents(it.subtitle)}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Mobile — stacked cards (unchanged) */}
        <div className="md:hidden flex flex-col gap-6">
          {items.map((it, idx) => {
            const iconUrl = it?.icon?.fields?.file?.url ? `https:${it.icon.fields.file.url}` : null;
            return (
              <article
                key={`m-${idx}`}
                className="rounded-2xl border border-white/10 bg-black/50 shadow-[inset_5px_5px_8px_rgba(0,0,0,0.05)] p-6 flex items-start gap-6"
              >
                {iconUrl && (
                  <img
                    src={iconUrl}
                    alt={it?.title || "icon"}
                    className="w-[40px] h-[40px] object-contain shrink-0"
                  />
                )}
                <div className="flex-1 flex flex-col gap-4">
                  <h3 className="text-[24px] leading-[32px] font-light">{it?.title}</h3>
                  <div className="text-[16px] leading-[24px] text-white/90 [&_p]:m-0">
                    {it?.subtitle && documentToReactComponents(it.subtitle)}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
