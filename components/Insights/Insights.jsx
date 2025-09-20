"use client"; // needed so the page numbers/arrows can change the slice

import { useMemo, useState } from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import BlogPosts from "./BlogPosts";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile"; // ensure this exists
import HeaderLight from "../Home02/HeaderLight";   //<-- added

export default function Insights({ page }) {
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
    .filter((category, index, self) => 
      index === self.findIndex((c) => c.id === category.id)
    )
    .slice(0, 4);

  const tags = (mixed || [])
    .filter((e) => e?.fields?.tag || e?.fields?.tagSlug)
    .map((e) => ({
      id: e?.sys?.id,
      title: e?.fields?.tag || "",
      slug: e?.fields?.tagSlug || "",
    }))
    .filter((tag, index, self) => 
      index === self.findIndex((t) => t.id === tag.id)
    );

  // -------- Pagination state (12 posts per page) --------
  const allPosts = Array.isArray(pf.posts) ? pf.posts : [];
  const pageSize = 12;
  const [pageIndex, setPageIndex] = useState(0); // 0-based
  const pageCount = Math.max(1, Math.ceil(allPosts.length / pageSize));

  const pagePosts = useMemo(() => {
    const start = pageIndex * pageSize;
    return allPosts.slice(start, start + pageSize);
  }, [allPosts, pageIndex]);

  const block1 = pagePosts.slice(0, 4);
  const block2 = pagePosts.slice(4, 8);
  const block3 = pagePosts.slice(8, 12);

  const goPrev = () => setPageIndex((p) => Math.max(0, p - 1));
  const goNext = () => setPageIndex((p) => Math.min(pageCount - 1, p + 1));
  const goTo = (n) => setPageIndex(n);

  return (
    <>
      <HeaderLight /> {/* <-- added */}
      <main className="relative w-full bg-white text-[#141414]">
        {/* ===== HERO: video bg + heading/subheading + categories + tags/search ===== */}
        <section className="relative isolate w-full overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/videos/white.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="pointer-events-none absolute inset-0 bg-white/70" />

          <div className="relative z-10 w-full px-4 md:px-8 xl:px-[184px] pt-[160px] pb-12 md:pb-16">
            {/* Heading / Subheading */}
            <div className="w-full md:max-w-[786px] flex flex-col gap-[35px]">
              <h1
                className="text-[60px] leading-[68px] font-light tracking-[-0.01em]"
                style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
              >
                {heading}
              </h1>

              {subheading && (
                <div
                  className="max-w-[534px] text-[18px] leading-[26px] font-normal"
                  style={{ fontFamily: "Test Sohne, sans-serif" }}
                >
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>

            {/* Category pills */}
            {categories.length > 0 && (
              <div
                className="mt-8 w-full md:w-[1004px] h-[69px] rounded-[380px] border border-[#F2F2F2] bg-white/30 backdrop-blur-[3.42px] p-1.5 overflow-hidden"
                style={{
                  boxShadow:
                    "inset 0 0.6px 3.5px rgba(0,0,0,0.15), 0 6.459px 14px rgba(0,0,0,0.10)",
                }}
              >
                <div className="grid grid-cols-4 gap-2 h-full">
                  <input
                    type="radio"
                    name="insights-category"
                    defaultChecked
                    className="sr-only"
                    aria-hidden="true"
                  />
                  {categories.map((c, i) => (
                    <label
                      key={c.id || c.slug || i}
                      className="flex items-center justify-center cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="insights-category"
                        value={c.slug || c.title}
                        className="peer sr-only"
                      />
                      {/* Shows a thin gradient ring ONLY when selected */}
                      <span
                        className="
                          p-[1.1px] rounded-[28.8px]
                          transition-[background]
                          bg-transparent
                          peer-checked:bg-[linear-gradient(268deg,#59B3E4_0%,#0E3EAF_100%)]
                        "
                      >
                        {/* Inner pill: opaque (no gradient bleed), no shadow */}
                        <span
                          className="
                            h-[57px] w-[247px] max-w-full flex items-center justify-center
                            rounded-[28.8px]
                            bg-white px-[14.4px]
                            border border-transparent shadow-none
                          "
                        >
                          <span
                            className="text-[22px] leading-[30px] font-normal"
                            style={{ fontFamily: 'Test Sohne Breit, TestSohne, sans-serif' }}
                          >
                            {c.title}
                          </span>
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Tags + Search */}
            {tags.length > 0 && (
              <div className="mt-8 inline-flex items-start gap-[120px] w-full">
                <div className="w-[1075px] flex flex-wrap items-start content-start gap-x-[24px] gap-y-[16px]">
                  <input
                    type="radio"
                    name="insights-tag"
                    defaultChecked
                    className="sr-only"
                    aria-hidden="true"
                  />
                  {tags.map((t, i) => (
                    <label key={t.id || t.slug || i} className="cursor-pointer">
                      <input
                        type="radio"
                        name="insights-tag"
                        value={t.slug || t.title}
                        className="peer sr-only"
                      />
                      <span className="inline-flex items-center h-[40px] border-b-2 border-transparent peer-checked:border-black peer-checked:font-semibold">
                        <span
                          className="text-[20px] leading-[26px]"
                          style={{
                            fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                            color: "#141414",
                          }}
                        >
                          {t.title}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>

                {/* Search input */}
                <div
                  className="w-[291px] h-[54px] flex items-center justify-between px-[14px] py-[12px] border-b-2 border-black"
                  role="search"
                >
                  <input
                    type="text"
                    placeholder="Search"
                    aria-label="Search"
                    className="flex-1 bg-transparent outline-none text-[24px] leading-[30px]"
                    style={{ fontFamily: "Test Sohne, sans-serif", color: "#000" }}
                  />
                  <span className="inline-flex items-center justify-center w-6 h-6 shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z"
                        stroke="black"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ===== Blog Posts Section (12 posts / page: 3 × 4) ===== */}
        <section id="insights-sections" className="relative w-full bg-[#FFFFFF]">
          <div className="px-4 md:px-8 xl:px-[184px] py-[80px] space-y-[120px]">
            {block1.length > 0 && <BlogPosts posts={block1} />}
            {block2.length > 0 && <BlogPosts posts={block2} />}
            {block3.length > 0 && <BlogPosts posts={block3} />}
          </div>
        </section>

        {/* ===== Pagination Section (functional, same UI) ===== */}
        <section className="w-full flex items-center justify-center py-12">
          <div className="flex items-center gap-6">
            {/* Left Arrow */}
            <button
              type="button"
              aria-label="Previous page"
              onClick={goPrev}
              disabled={pageIndex === 0}
              className={pageIndex === 0 ? "opacity-40 cursor-not-allowed" : ""}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <g clip-path="url(#clip0_5703_3524)">
                  <path d="M24.1625 11.5108L12.1733 23.5L10.8668 22.1917L20.6256 12.4347H-2.00293V10.5869H23.2386L24.1625 11.5108ZM21.3745 8.7391H18.7598L10.8289 0.806466L12.1354 -0.5L21.3745 8.7391Z" fill="#141414"/>
                </g>
                <defs>
                  <clipPath id="clip0_5703_3524">
                    <rect width="24" height="24" fill="white" transform="translate(24) rotate(90)"/>
                  </clipPath>
                </defs>
              </svg>
            </button>

            {/* Page numbers */}
            <div className="flex items-center gap-6 text-[18px] font-normal">
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((num, idx) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`transition-colors ${
                    idx === pageIndex
                      ? "text-[#217598] font-semibold"
                      : "text-[#141414] hover:text-[#217598]"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              aria-label="Next page"
              onClick={goNext}
              disabled={pageIndex >= pageCount - 1}
              className={`rotate-180 ${
                pageIndex >= pageCount - 1 ? "opacity-40 cursor-not-allowed" : ""
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M-0.162483 11.5108L11.8267 23.5L13.1332 22.1917L3.37436 12.4347H26.0029V10.5869H0.761427L-0.162483 11.5108ZM2.62549 8.7391H5.24022L13.1711 0.806466L11.8646 -0.5L2.62549 8.7391Z"
                  fill="#979797"
                />
              </svg>
            </button>
          </div>
        </section>

        {/* ===== CTA Section (with background) ===== */}
        <section className="relative z-10 min-h-screen flex items-center justify-center text-white overflow-hidden">
          {/* Background video */}
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/videos/mask.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Content */}
          <div className="relative z-10 w-full">
            <div className="hidden md:block">
              <CtaSection data={pf.ctaSection?.fields} />
            </div>
            <div className="block md:hidden">
              <CtaSectionMobile data={pf.ctaSection?.fields} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
