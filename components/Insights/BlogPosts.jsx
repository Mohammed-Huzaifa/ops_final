"use client";

/**
 * NOTE: This file only changes:
 *  - bottom three cards: title overlays image (like top hero) [already done]
 *  - bottom card content shows ONLY blue read-time row (no date)
 *  - gradient line after excerpt
 *  - tag pills + "Learn more" aligned like top
 * Everything else remains exactly as before.
 */

import Image from "next/image";

/* -------------------- helpers -------------------- */

function titleOf(it) {
  return it?.fields?.postTitle || it?.fields?.title || "";
}
function hrefOf(it) {
  const slug = it?.fields?.slug;
  return slug ? `/post/${slug}` : "#";
}
function imageUrlOf(it) {
  const url = it?.fields?.image?.fields?.file?.url;
  return url ? `https:${url}` : null;
}

/** Minimal rich-text -> plain text (no external deps) */
function richToPlain(node) {
  if (!node) return "";
  const t = node?.nodeType;
  if (t === "text") return node.value || "";
  const kids = node.content || [];
  return kids.map(richToPlain).join("");
}
function excerptOf(it) {
  // EXACT key: exercpt
  const ex = it?.fields?.exercpt;
  if (!ex) return "";
  if (typeof ex === "string") return ex;
  try {
    return richToPlain(ex).trim();
  } catch {
    return "";
  }
}

/** tags from fields.tagsList (string[]) or fields.tags (string[]) or metadata.tags (sys.id[]) */
function tagsOf(it) {
  // First try tagsList (matches Insights.jsx approach)
  const tagsList = it?.fields?.tagsList || it?.fields?.tags || [];
  if (Array.isArray(tagsList) && tagsList.length) {
    return tagsList.filter(Boolean);
  }

  // Fallback to metadata.tags
  const metaTags = Array.isArray(it?.metadata?.tags)
    ? it.metadata.tags.map((t) => t?.sys?.id).filter(Boolean)
    : [];
  return metaTags;
}

/** date + time helpers (used in top hero only) */
function dateText(it) {
  return it?.fields?.date || it?.fields?.publishedAt || "";
}
function timeText(it) {
  return it?.fields?.time || "";
}

/* ------------------------------ UI bits ----------------------------------- */

function TagPill({ children }) {
  return (
    <span
      className="
        inline-flex items-center justify-center
        h-[33.75px] px-[15.75px]
        rounded-[22.5px]
        border border-[#F2F2F2]          /* 1.125px ~ 1px in Tailwind */
        bg-transparent
      "
      style={{
        boxShadow:
          "0 5.091px 10.183px 0 rgba(0,0,0,0.03), 6.364px 6.364px 10.183px 0 rgba(0,0,0,0.05) inset",
      }}
    >
      <span
        className="text-[#141414] text-[12px] leading-[33.75px] font-light"
        style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
      >
        {children}
      </span>
    </span>
  );
}

function LearnMore({ href, as = "a" }) {
  const Component = as;
  return (
    <Component
      href={as === "a" ? href : undefined}
      className={`group inline-flex items-center gap-2 text-[12px] leading-[150%] min-w-[92px] [font-family:TestSohne,sans-serif] font-[200] text-[#141414] ${
        as === "span" ? "cursor-pointer" : ""
      }`}
    >
      Learn more
      <Image
        src="/assets/images/arrow-right-blue.png"
        alt="Arrow right"
        width={12}
        height={12}
        className="block translate-x-0 transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Component>
  );
}

// small helper – turns "5 min ago" into "5 min read"
function readTimeOf(it) {
  const raw = it?.fields?.time ?? "";
  return String(raw).replace(/\bago\b/i, "read");
}

// the blue clock icon used in the read-time row
function ClockIcon({ className = "", size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      className={className}
      aria-hidden="true"
      fill="var(--NewPrimaryBlue, #217598)"
    >
      <path d="M6.81055 0.189453C10.572 0.189453 13.6211 3.23862 13.6211 7.00008C13.6211 10.7615 10.572 13.8106 6.81055 13.8106C3.04908 13.8106 0 10.7615 0 7.00008C0 3.23862 3.04908 0.189453 6.81055 0.189453ZM6.81055 1.35774C3.69317 1.35774 1.16829 3.88263 1.16829 7.00001C1.16829 10.1174 3.69317 12.6423 6.81055 12.6423C9.92794 12.6423 12.4528 10.1174 12.4528 7.00001C12.4528 3.88263 9.92794 1.35774 6.81055 1.35774ZM7.39258 3.9375C7.71475 3.9375 7.97656 4.19931 7.97656 4.52148V7.29297L9.98266 8.44903C10.2619 8.61339 10.3527 8.96586 10.1883 9.24512C10.0239 9.52438 9.67145 9.61523 9.39219 9.45086L7.14131 8.12031C6.98088 8.02594 6.88477 7.85207 6.88477 7.66406V4.52148C6.88477 4.19931 7.14658 3.9375 7.39258 3.9375Z" />
    </svg>
  );
}

/* ---------------------------- Component ------------------------------------ */

export default function BlogPosts({ posts = [] }) {
  const seen = new Set();
  const items = posts.filter((p) => {
    const id = p?.sys?.id || Math.random().toString(36);
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
  if (!items.length) return null;

  const first = items[0];
  const rest = items.slice(1, 4);

  const heroImg = imageUrlOf(first);
  const heroTitle = titleOf(first);
  const heroExcerpt = excerptOf(first);
  const heroTags = tagsOf(first);
  const heroDate = dateText(first);
  const heroTime = timeText(first);
  const heroHref = hrefOf(first);

  return (
    <section className="w-full">
      {/* Top row: image + right-side content */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Featured image with centered title honoring line-breaks */}
        <a href={heroHref} className="relative block">
          <div className="relative overflow-hidden rounded-[24px]">
            {heroImg ? (
              <Image
                src={heroImg}
                alt={heroTitle || "post image"}
                width={1600}
                height={900}
                className="h-full w-full aspect-[16/9] object-cover"
                priority
              />
            ) : (
              <div className="aspect-[16/9] w-full rounded-[24px] bg-[#f2f2f2]" />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_100%)]" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-8 text-left ">
              <h3
                className="whitespace-pre-line text-[1.8vw] 2xl:text-[28px] leading-[135%] font-[200] text-white md:max-w-[520px]"
                style={{
                  fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                }}
              >
                {heroTitle}
              </h3>
            </div>
          </div>
        </a>

        {/* Right side content column */}
        <div className="flex flex-col gap-4 py-8">
          {/* was: date left, plain time right */}
          {(heroDate || heroTime) && (
            <div 
            style={{
              fontFamily: "TestSohne, sans-serif",
            }}
            className="flex items-center justify-between text-[14px] font-[200] text-[#7a7a7a]">
              <span>{heroDate}</span>

              {/* time with clock icon (blue), consistent with bottom cards */}
              {heroTime ? (
                <span className="flex items-center gap-2 text-[var(--NewPrimaryBlue,#217598)]">
                  <ClockIcon size={14} />
                  <span>{readTimeOf(first)}</span>
                </span>
              ) : null}
            </div>
          )}

          {heroExcerpt && (
            <p
              className="text-[2vw] xl:text-[18px] leading-[2.7vw] xl:leading-[150%] text-[#141414] mt-0 font-[200] line-clamp-4"
              style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
            >
              {heroExcerpt}
            </p>
          )}

          <div className="h-px w-full bg-gradient-to-r from-[#5B93E4] to-transparent" />

          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-3 text-[14px] leading-[150%]">
              {heroTags.slice(0, 3).map((t, i) => (
                <TagPill key={`hero-${String(t?.sys?.id ?? t ?? "")}-${i}`}>
                  {fmtTag(t)}
                </TagPill>
              ))}
            </div>
            <LearnMore href={heroHref} />
          </div>
        </div>
      </div>

      {/* Bottom three cards */}
      {rest.length > 0 && (
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {rest.map((it) => {
            const img = imageUrlOf(it);
            const t = titleOf(it);
            const tm = timeText(it);
            const ex = excerptOf(it);
            const hr = hrefOf(it);
            const tg = tagsOf(it);

            return (
              <a
                href={hr}
                key={it?.sys?.id || t}
                className="group block overflow-hidden rounded-[20px] bg-white"
              >
                <div className="relative overflow-hidden rounded-[20px]">
                  {img ? (
                    <Image
                      src={img}
                      alt={t || "post image"}
                      width={1200}
                      height={675}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  ) : (
                    <div className="aspect-[16/9] w-full bg-[#f2f2f2]" />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_100%)]" />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-12 text-center">
                    <h4
                      className="whitespace-pre-line text-left text-[1.5vw] 2xl:text-[24px] leading-[1.35] font-[200] text-white md:max-w-[520px]"
                      style={{
                        fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                      }}
                    >
                      {t}
                    </h4>
                  </div>
                </div>

                <div className="px-2 pt-3">
                  {tm && (
                    <div className="mb-2 flex items-center gap-2 text-[12px]  text-[var(--NewPrimaryBlue,#217598)]">
                      <ClockIcon />
                      <span>{readTimeOf(it)}</span>
                    </div>
                  )}

                  {ex && (
                    <p
                      className="mb-3 text-[1.5vw] xl:text-[16px] leading-[2.25vw] xl:leading-[30px] text-[#141414] line-clamp-4 "
                      style={{
                        fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                      }}
                    >
                      {ex}
                    </p>
                  )}

                  <div className="h-px w-full bg-gradient-to-r from-[#5B93E4] to-transparent" />

                  <div className="mt-3 flex items-center justify-between">
                    <div
                      className="flex flex-wrap gap-3"
                      style={{
                        fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                      }}
                    >
                      {tg.slice(0, 3).map((tag, i) => (
                        <TagPill
                          key={`${it?.sys?.id || Math.random()}-${String(
                            tag?.sys?.id ?? tag ?? ""
                          )}-${i}`}
                        >
                          {fmtTag(tag)}
                        </TagPill>
                      ))}
                    </div>
                    <LearnMore href={hr} as="span" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* ------------------------------- utils ------------------------------------- */

function fmtTag(s) {
  let str = "";
  if (typeof s === "string") {
    str = s;
  } else if (s && typeof s === "object") {
    str =
      s?.fields?.tag ?? s?.fields?.name ?? s?.fields?.title ?? s?.sys?.id ?? "";
  } else if (s != null) {
    str = String(s);
  }
  if (!str) return "";

  return str
    .replace(/[-_]/g, " ")
    .replace(/\bai\b/i, "AI")
    .replace(/\bllmops\b/i, "LLMOps")
    .replace(/\baws\b/i, "AWS")
    .replace(/\bsmb\b/i, "SMB")
    .replace(/\bsaas\b/i, "SaaS")
    .replace(/\bdevops\b/i, "DevOps")
    .replace(/\bapi\b/i, "API")
    .replace(/\bml\b/i, "ML")
    .replace(/\b(\w)(\w*)/g, (_, a, b) => a.toUpperCase() + b.toLowerCase());
}
