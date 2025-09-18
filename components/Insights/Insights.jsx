// components/Insights/Insights.jsx
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import BlogPosts from "./BlogPosts";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile"; // ensure this exists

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
    .slice(0, 4);

  const tags = (mixed || [])
    .filter((e) => e?.fields?.tag || e?.fields?.tagSlug)
    .map((e) => ({
      id: e?.sys?.id,
      title: e?.fields?.tag || "",
      slug: e?.fields?.tagSlug || "",
    }));

  return (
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
                    <span className="p-[1.1px] rounded-[28.8px] peer-checked:bg-[linear-gradient(268deg,#59B3E4_0%,#0E3EAF_100%)] transition-colors">
                      <span className="">
                        <span
                          className="text-[22px] leading-[30px] font-normal"
                          style={{
                            fontFamily:
                              "Test Sohne Breit, TestSohne, sans-serif",
                          }}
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
                    <span className="inline-flex items-center h-[40px] border-b-2 border-transparent peer-checked:border-black">
                      <span
                        className="text-[20px] leading-[26px] font-normal"
                        style={{
                          fontFamily:
                            "Test Sohne Breit, TestSohne, sans-serif",
                          color: "#141414",
                        }}
                      >
                        {t.title}
                      </span>
                    </span>
                  </label>
                ))}
              </div>

              <button
                type="button"
                className="w-[291px] h-[54px] flex items-center justify-between px-[14px] py-[12px] border-b-2 border-black"
                aria-label="Open search"
              >
                <span
                  className="text-[24px] leading-[30px] font-normal"
                  style={{ fontFamily: "Test Sohne, sans-serif", color: "#000" }}
                >
                  Search
                </span>
                <span className="inline-flex items-center justify-center w-6 h-6">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="6" stroke="#000" strokeWidth="1.5" />
                    <path
                      d="M16.5 16.5L21 21"
                      stroke="#000"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

            {/* ===== Blog Posts Section ===== */}
            <section id="insights-sections" className="relative w-full bg-[#FFFFFF]">
        <div className="px-4 md:px-8 xl:px-[184px] py-[80px] space-y-[120px]">
          {/* First block */}
          <BlogPosts posts={pf.posts || []} />

          {/* Second block (duplicate) */}
          <BlogPosts posts={pf.posts || []} />

          {/* Third block (duplicate) */}
          <BlogPosts posts={pf.posts || []} />
        </div>
      </section>

      {/* ===== Pagination Section ===== */}
<section className="w-full flex items-center justify-center py-12">
  <div className="flex items-center gap-6">
    {/* Left Arrow */}
    <button type="button" aria-label="Previous page">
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

    {/* Page numbers */}
    <div className="flex items-center gap-6 text-[18px] font-normal">
      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          type="button"
          className={`transition-colors ${
            num === 1 ? "text-[#217598] font-semibold" : "text-[#141414] hover:text-[#217598]"
          }`}
        >
          {num}
        </button>
      ))}
    </div>

    {/* Right Arrow (flipped) */}
    <button type="button" aria-label="Next page" className="rotate-180">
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
          src="/assets/videos/mask.mp4" // 🔹 use same path as homepage CTA background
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
  );
}
