"use client";

import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { useState } from "react";
import BlogPostsMobile from "./Blogposts.mobile";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile";
import HeaderLight from "../Home02/HeaderLight";

export default function InsightsMobile({ page }) {
  const [isTagsDropdownOpen, setIsTagsDropdownOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState({ value: "all", label: "All" });

  const pf = page?.fields || {};
  const heading = pf.heading || pf.title || "";
  const subheading = pf.subheading || null;

  const mixed =
    pf.categoryTagsSection ||
    pf.categoryAndTagsSection ||
    pf.filterSection ||
    [];

  const categories = (mixed || [])
    .filter((e) => e?.fields?.category || e?.fields?.categorySlug)
    .map((e) => ({
      id: e?.sys?.id,
      title: e?.fields?.category || "",
      slug: e?.fields?.categorySlug || "",
    }))
    .slice(0, 4);

  const tags = (mixed || [])
    .filter((e) => e?.fields?.tag || e?.fields?.tagSlug)
    .map((e) => ({
      id: e?.sys?.id,
      label: e?.fields?.tag || "",
      value: e?.fields?.tagSlug || e?.fields?.tag || "",
    }));

  return (
    <>
      <HeaderLight />
      <main className="relative w-full bg-white text-[#141414]">
        {/* ===== HERO ===== */}
        <section className="relative isolate w-full overflow-hidden">
          <video className="absolute inset-0 h-full w-full object-cover" src="/assets/videos/white.mp4" autoPlay loop muted playsInline />
          <div className="pointer-events-none absolute inset-0 bg-white/70" />

          <div className="relative z-10 w-full px-4 pt-[140px] pb-8">
            {/* Heading / Subheading */}
            <div className="w-full flex flex-col gap-6 mt-10">
              <h1 className="text-[32px] text-center leading-[38px] font-light tracking-[-0.01em]" style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}>
                {heading}
              </h1>
              {subheading && (
                <div className="text-[16px] leading-[22px] font-normal text-center" style={{ fontFamily: "Test Sohne, sans-serif" }}>
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>

            {/* Category pills - Mobile: Horizontal carousel (unchanged except hidden scrollbar) */}
            {categories.length > 0 && (
              <div className="mt-6 ml-6">
                <div className="w-full h-[57px] rounded-[380px] border border-[#F2F2F2] bg-white/30 backdrop-blur-[3.42px] p-1.5 overflow-hidden shadow-[inset_0_0.6px_3.5px_rgba(0,0,0,0.15),0_6.459px_14px_rgba(0,0,0,0.10)]">
                  <div className="flex gap-2 h-full overflow-x-auto no-scrollbar">
                    <input type="radio" name="insights-category" defaultChecked className="sr-only" aria-hidden="true" />
                    {categories.map((c, i) => (
                      <label key={c.id || c.slug || i} className="flex items-center justify-center cursor-pointer flex-shrink-0">
                        <input type="radio" name="insights-category" value={c.slug || c.title} className="peer sr-only" />
                        <span className="p-[1.1px] rounded-[28.8px] transition-[background] bg-transparent peer-checked:bg-[linear-gradient(268deg,#59B3E4_0%,#0E3EAF_100%)]">
                          <span className="h-[45px] w-[200px] flex items-center justify-center rounded-[28.8px] bg-white px-[14.4px] border border-transparent shadow-none whitespace-nowrap">
                            <span className="text-[18px] leading-[24px] font-semibold" style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}>
                              {c.title}
                            </span>
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Search (left) + TAGS dropdown (right, opens ABOVE) */}
            <div className="mt-6">
              <div className="relative isolate flex items-center justify-between gap-3 w-full overflow-visible">
                {/* Left: search icon button — NO BORDER now */}
                <button type="button" aria-label="Search" className="shrink-0 p-2" onClick={() => {}}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                {/* Right: TAGS dropdown trigger */}
                <div className="relative grow flex justify-end">
                  <button
                    type="button"
                    className="w-[210px] max-w-full h-[44px] inline-flex items-center justify-between border-b-2 border-black px-0"
                    onClick={() => setIsTagsDropdownOpen((v) => !v)}
                    aria-label="Toggle tags dropdown"
                  >
                    <span className="text-[18px] leading-[24px] font-normal truncate" style={{ fontFamily: "Test Sohne, sans-serif", color: "#000" }}>
                      Tags : {selectedTag.label}
                    </span>
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" className={`transition-transform ${isTagsDropdownOpen ? "rotate-180" : ""}`}>
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {/* Panel — opens ABOVE; renders TAGS */}
                  {isTagsDropdownOpen && (
                    <div className="absolute right-0 bottom-full mb-2 z-50 w-[260px] max-w-[min(90vw,320px)] rounded-lg border border-gray-200 bg-white shadow-lg max-h-48 overflow-y-auto">
                      <div className="p-2">
                        <label className="block cursor-pointer hover:bg-gray-50 rounded p-2">
                          <input
                            type="radio"
                            name="insights-tags-dropdown"
                            value="all"
                            className="peer sr-only"
                            defaultChecked={selectedTag.value === "all"}
                            onChange={() => {
                              setSelectedTag({ value: "all", label: "All" });
                              setIsTagsDropdownOpen(false);
                            }}
                          />
                          <span className="inline-flex items-center h-[32px] peer-checked:font-semibold">
                            <span className="text-[16px] leading-[22px]" style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif", color: "#141414" }}>
                             
                            </span>
                          </span>
                        </label>

                        {tags.map((t) => (
                          <label key={t.id || t.value} className="block cursor-pointer hover:bg-gray-50 rounded p-2">
                            <input
                              type="radio"
                              name="insights-tags-dropdown"
                              value={t.value}
                              className="peer sr-only"
                              onChange={() => {
                                setSelectedTag({ value: t.value, label: t.label });
                                setIsTagsDropdownOpen(false);
                              }}
                              checked={selectedTag.value === t.value}
                            />
                            <span className="inline-flex items-center h-[32px] peer-checked:font-semibold">
                              <span className="text-[16px] leading-[22px]" style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif", color: "#141414" }}>
                                {t.label}
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Blog Posts ===== */}
        <section id="insights-sections" className="relative w-full bg-[#FFFFFF]">
          <div className="px-4 py-12 space-y-16">
            <BlogPostsMobile posts={pf.posts || []} />
            <BlogPostsMobile posts={pf.posts || []} />
            <BlogPostsMobile posts={pf.posts || []} />
          </div>
        </section>

        {/* ===== Pagination ===== */}
        <section className="w-full flex items-center justify-center py-8">
          <div className="flex items-center gap-4">
            <button type="button" aria-label="Previous page">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M-0.162483 11.5108L11.8267 23.5L13.1332 22.1917L3.37436 12.4347H26.0029V10.5869H0.761427L-0.162483 11.5108ZM2.62549 8.7391H5.24022L13.1711 0.806466L11.8646 -0.5L2.62549 8.7391Z" fill="#979797" />
              </svg>
            </button>

            <div className="flex items-center gap-4 text-[16px] font-normal">
              {[1, 2, 3].map((num) => (
                <button key={num} type="button" className={`transition-colors ${num === 1 ? "text-[#217598] font-semibold" : "text-[#141414] hover:text-[#217598]"}`}>
                  {num}
                </button>
              ))}
              <span className="text-[#979797]">...</span>
              <button type="button" className="text-[#141414] hover:text-[#217598] transition-colors">5</button>
            </div>

            <button type="button" aria-label="Next page" className="rotate-180">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M-0.162483 11.5108L11.8267 23.5L13.1332 22.1917L3.37436 12.4347H26.0029V10.5869H0.761427L-0.162483 11.5108ZM2.62549 8.7391H5.24022L13.1711 0.806466L11.8646 -0.5L2.62549 8.7391Z" fill="#979797" />
              </svg>
            </button>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="relative z-10 min-h-screen flex items-center justify-center text-white overflow-hidden">
          <video className="absolute inset-0 h-full w-full object-cover" src="/assets/videos/mask.mp4" autoPlay loop muted playsInline />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 w-full">
            <CtaSectionMobile data={pf.ctaSection?.fields} />
          </div>
        </section>
      </main>

      {/* global: hide horizontal scrollbar but keep swipe */}
      <style jsx global>{`
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
}
