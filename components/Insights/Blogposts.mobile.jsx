// components/Insights/mobile/BlogPosts.mobile.jsx
"use client";

import Image from "next/image";

/* -------------------- helpers -------------------- */

function titleOf(it) {
  return it?.fields?.postTitle || it?.fields?.title || "";
}
function hrefOf(it) {
  const slug = it?.fields?.slug;
  return slug ? `/blog/${slug}` : "#";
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
    <span className="inline-flex items-center rounded-full border border-[#EAEAEA] bg-white/60 px-2 py-1 text-[11px] font-normal leading-none text-[#141414] shadow-[0_4.5px_9px_rgba(0,0,0,0.03)]">
      {children}
    </span>
  );
}

function LearnMore({ href, isInsideLink = false }) {
  if (isInsideLink) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#141414]">
        Learn more
        <span className="block translate-x-0 transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      </span>
    );
  }
  
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1.5 text-[11px] font-medium text-[#141414]"
    >
      Learn more
      <span className="block translate-x-0 transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </a>
  );
}

// small helper – turns "5 min ago" into "5 min read"
function readTimeOf(it) {
  const raw = it?.fields?.time ?? "";
  return String(raw).replace(/\bago\b/i, "read");
}

// the blue clock icon used in the read-time row
function ClockIcon({ className = "", size = 12 }) {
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

export default function BlogPostsMobile({ posts = [] }) {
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
      {/* Mobile Hero: Full width, stacked layout */}
      <a href={heroHref} className="block space-y-6 group">
        {/* Featured image with centered title */}
        <div className="relative block">
          <div className="relative overflow-hidden rounded-[16px]">
            {heroImg ? (
              <Image
                src={heroImg}
                alt={heroTitle || "post image"}
                width={800}
                height={450}
                className="h-full w-full aspect-[16/9] object-cover"
                priority
              />
            ) : (
              <div className="aspect-[16/9] w-full rounded-[16px] bg-[#f2f2f2]" />
            )}
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_100%)]" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
              <h3
                className="whitespace-pre-line text-[24px] leading-[1.3] font-normal text-white"
                style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
              >
                {heroTitle}
              </h3>
            </div>
          </div>
        </div>

        {/* Hero content below image on mobile */}
        <div className="flex flex-col gap-4">
          {(heroDate || heroTime) && (
            <div 
            style={{ fontFamily: "TestSohne, sans-serif" }}
            className="flex items-center justify-between text-[200] text-[12px] text-[#7a7a7a]">
              <span>{heroDate}</span>
              <span className="text-[#217598]">{heroTime}</span>
            </div>
          )}

          {heroExcerpt && (
            <p
              className="text-[18px] leading-[26px] text-[#141414] font-normal line-clamp-4"
              style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
            >
              {heroExcerpt}
            </p>
          )}

          <div className="h-px w-full bg-gradient-to-r from-[#5B93E4] to-transparent" />

          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {heroTags.slice(0, 2).map((t, i) => (
                <TagPill key={`${String(t?.sys?.id ?? t ?? "")}-${i}`}>{fmtTag(t)}</TagPill>
              ))}
            </div>
            <div className="group-hover:translate-x-0.5 transition-transform duration-200">
              Learn more →
            </div>
          </div>
        </div>
      </a>

      {/* Bottom cards - Mobile: Single column stack */}
      {rest.length > 0 && (
        <div className="mt-12 space-y-8">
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
                className="group block overflow-hidden rounded-[16px] bg-white"
              >
                {/* Image with overlayed title */}
                <div className="relative overflow-hidden rounded-[16px]">
                  {img ? (
                    <Image
                      src={img}
                      alt={t || "post image"}
                      width={600}
                      height={337}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  ) : (
                    <div className="aspect-[16/9] w-full bg-[#f2f2f2]" />
                  )}
                  <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_100%)]" />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 text-center">
                    <h4
                      className="whitespace-pre-line text-[18px] leading-[1.3] font-normal text-white"
                      style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
                    >
                      {t}
                    </h4>
                  </div>
                </div>

                {/* Content below image */}
                <div className="px-1 pt-3">
                  {/* read-time row */}
                  {tm && (
                    <div className="mb-2 flex items-center gap-2 text-[11px] text-[var(--NewPrimaryBlue,#217598)]">
                      <ClockIcon />
                      <span>{readTimeOf(it)}</span>
                    </div>
                  )}

                  {/* excerpt */}
                  {ex && (
                    <p 
                      className="mb-3 text-[14px] leading-[22px] text-[#141414] line-clamp-4" 
                      style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
                    >
                      {ex}
                    </p>
                  )}

                  {/* gradient divider */}
                  <div className="h-px w-full bg-gradient-to-r from-[#5B93E4] to-transparent" />

                  {/* tags + learn more */}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2" style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}>
                      {tg.slice(0, 2).map((tag, i) => (
                        <TagPill key={`${String(tag?.sys?.id ?? tag ?? "")}-${i}`}>
                          {fmtTag(tag)}
                        </TagPill>
                      ))}
                    </div>
                    <LearnMore href={hr} isInsideLink={true} />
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
      s?.fields?.tag ??
      s?.fields?.name ??
      s?.fields?.title ??
      s?.sys?.id ??
      "";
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