// components/StickyCardsMobile.jsx
"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { motion } from "framer-motion";

/** Coerce whatever comes in into a real array */
const toArray = (v) => {
  if (!v) return [];
  if (Array.isArray(v)) return v;
  if (v.items && Array.isArray(v.items)) return v.items;
  if (typeof v.length === "number" && typeof v !== "string") {
    try {
      return Array.from(v);
    } catch {}
  }
  if (v instanceof Map || v instanceof Set) return Array.from(v.values());
  return [];
};

/** Normalize a Contentful entry (item or item.fields) to { title, subtitle, iconUrl } */
function normalizeCard(raw) {
  const f = raw?.fields ?? raw ?? {};
  const title = f.heading ?? f.title ?? f.name ?? null;
  const subtitle = f.subtitle ?? f.description ?? f.body ?? f.copy ?? null;
  const asset =
    f.icon?.fields?.file ??
    f.image?.fields?.file ??
    f.logo?.fields?.file ??
    null;
  const iconUrl = asset?.url ? `https:${asset.url}` : null;
  return { title, subtitle, iconUrl };
}

/** Render string / rich-text / ReactNode for subtitle */
function RenderSubtitle({ sub }) {
  if (!sub) return null;
  if (typeof sub === "object" && sub?.nodeType === "document") {
    return <>{documentToReactComponents(sub)}</>;
  }
  if (typeof sub === "string") return <p>{sub}</p>;
  return sub;
}

export default function StickyCardsMobile({ 
  heading, 
  description = "", 
  cards, 
  data,
  className = "" 
}) {
  const pathname = usePathname();
  
  const actualCards = cards || data?.childitem || data?.cards || data?.items || [];
  const actualHeading = heading || data?.heading;
  const actualDescription = description || data?.description;
  
  const rawList = useMemo(() => toArray(actualCards), [actualCards]);
  const items = useMemo(() => rawList.map(normalizeCard), [rawList]);

  return (
    <section className={`relative w-full text-white py-[110px] ${className}`}>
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
        <div className={`${pathname.includes('agentic') ? 'pb-[35px]' : 'pb-[82px]'}`}>
          {actualHeading && (
            <h2
              className="text-[28px] leading-[34px] font-light pb-2"
              style={{ fontFamily: "TestSohne, sans-serif", fontWeight: 300 }}
            >
              {actualHeading}
            </h2>
          )}
          {actualDescription && (
            <div
              className="mt-3 text-[16px] leading-[22px] font-normal max-w-full"
              style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
            >
              {actualDescription}
            </div>
          )}
        </div>

        {/* Cards stacked vertically */}
        <div className="space-y-4">
          {items.map((item, index) => (
            <CardMobile key={index} it={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Mobile Card ------------------------- */
function CardMobile({ it }) {
  return (
    <div
      className="group relative rounded-[14px] border-[0.5px] border-white/20 bg-black/50 shadow-[2.85px_2.85px_4.56px_rgba(0,0,0,0.05)_inset] card-hover"
    >
      {/* Hover gradient overlay */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none hover-gradient"
        style={{
          background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
          zIndex: 1,
          opacity: 0,
          transition: "opacity 0.3s ease-in-out",
        }}
      />
      
      {/* Gradient border overlay */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none"
        style={{
          background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
          padding: '1px',
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'xor',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          zIndex: 2
        }}
      />
      
      <div className="p-[24px] h-full relative z-10">
        <CardText it={it} />
      </div>
    </div>
  );
}

function CardText({ it }) {
  const { iconUrl, title, subtitle } = it || {};
  
  const hasTitle = !!title;
  const hasSubtitle = !!subtitle;
  if (!hasTitle && !hasSubtitle) return null;

  return (
    <>
      {hasTitle && (
        <div
          className="text-[18px] leading-[28px] relative z-10"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {title}
        </div>
      )}

      {hasSubtitle && (
        <div
          className="mt-[12px] font-[300] text-[16px] leading-[22px] relative z-10"
          style={{ fontFamily: "TestSöhne, sans-serif", fontWeight: 300 }}
        >
          <RenderSubtitle sub={subtitle} />
        </div>
      )}
    </>
  );
}