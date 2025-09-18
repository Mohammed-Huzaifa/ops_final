// components/Insights/BlogPosts.jsx
"use client";

import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

function titleOf(it) {
  return it?.fields?.postTitle || it?.fields?.title || "";
}
function hrefOf(it) {
  const slug = it?.fields?.slug;
  return slug ? `/insights/${slug}` : "#";
}
function imageUrlOf(it) {
  const url = it?.fields?.image?.fields?.file?.url;
  return url ? `https:${url}` : null;
}
function tagsOf(it) {
  const arr = it?.fields?.tags || [];
  return arr
    .map((t) => t?.fields?.tag || t?.fields?.title || t)
    .filter(Boolean);
}

/* ---------- Helpers for excerpt ---------- */
const isRichText = (node) =>
  node && typeof node === "object" && node.nodeType === "document" && Array.isArray(node.content);

function toPlainText(rt) {
  if (!rt) return "";
  if (typeof rt === "string") return rt.trim();
  try {
    const walk = (node) => {
      if (!node) return "";
      if (node.nodeType === "text") return node.value || "";
      const kids = node.content || [];
      let out = "";
      for (const k of kids) out += walk(k);
      return out;
    };
    return walk(rt).replace(/\s+/g, " ").trim();
  } catch {
    return "";
  }
}

function getExcerptField(fields = {}) {
  // Try the most likely keys first; keep others as safety nets
  return (
    fields.exercpt ||
    fields.exerpt ||         // typo safety
    fields.summary ||
    fields.description ||
    fields.exercptText ||
    fields.contents ||
    fields.content ||
    null
  );
}
/* ---------------------------------------- */

export default function BlogPosts({ posts = [] }) {
  // de-dupe by entry id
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

  const firstExcerptNode = getExcerptField(first?.fields);
  const firstExcerptText = isRichText(firstExcerptNode)
    ? ""                // we’ll render rich text directly
    : toPlainText(firstExcerptNode);

  return (
    <section aria-label="Insights posts" className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1488px] px-6 md:px-8">
        {/* top row */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-[70px]">
          {/* featured left */}
          <a href={hrefOf(first)} className="block w-full md:max-w-[716px]">
            <div className="relative rounded-[24px] overflow-hidden w-[716px] max-w-full h-[381px] bg-neutral-200">
              {imageUrlOf(first) && (
                <Image
                  src={imageUrlOf(first)}
                  alt={titleOf(first)}
                  fill
                  className="object-cover"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              {/* centered title */}
              <div className="absolute inset-0 flex items-center justify-center px-7 text-center">
                <h3 className="text-white font-normal text-[40px] leading-[56px]">
                  {titleOf(first)}
                </h3>
              </div>
            </div>
          </a>

          {/* right meta */}
          <div className="flex-1 min-w-0 flex justify-end flex-col">
            {(first?.fields?.date || first?.fields?.publishedAt || first?.fields?.time) && (
              <div className="text-[12px] text-black/60 mb-4">
                {first?.fields?.date || first?.fields?.publishedAt}
                {first?.fields?.time ? ` • ${first.fields.time}` : ""}
              </div>
            )}

            {/* Excerpt (Rich Text or plain string) */}
            {firstExcerptNode && (
              <div className="text-[24px] leading-[32px] text-black/80 pb-4 border-b border-black/10 py-10">
                {isRichText(firstExcerptNode)
                  ? documentToReactComponents(firstExcerptNode)
                  : <p>{firstExcerptText}</p>}
              </div>
            )}

            {/* Tags under the featured post – pill style to match category chips */}
            {tagsOf(first).length > 0 && (
            <div className="mt-6 flex flex-wrap gap-[11.25px]">
                {tagsOf(first).map((t, i) => (
                <span
                    key={`${t}-${i}`}
                    className="
                    inline-flex h-[33.75px] items-center justify-center
                    rounded-[22.5px] border border-[#F2F2F2]
                    px-[15.75px]
                    text-[13.5px] leading-[20px] font-normal text-[#141414]
                    shadow-[0_4.5px_9px_rgba(0,0,0,0.03),0_5.625px_9px_rgba(0,0,0,0.06)]
                    bg-white/0
                    "
                >
                    {t}
                </span>
                ))}
            </div>
            )}


            <div className="flex items-center justify-between">
              <div />
              <a
                href={hrefOf(first)}
                className="inline-flex items-center gap-2 text-[14px] leading-[20px]"
              >
                Learn more <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* bottom cards */}
        {rest.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((it) => {
              const exNode = getExcerptField(it?.fields);
              const exText = isRichText(exNode) ? "" : toPlainText(exNode);
              return (
                <a key={it?.sys?.id} href={hrefOf(it)} className="block">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-neutral-200">
                    {imageUrlOf(it) && (
                      <Image
                        src={imageUrlOf(it)}
                        alt={titleOf(it)}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <h4 className="mt-3 text-[16px] leading-[22px] font-medium">
                    {titleOf(it)}
                  </h4>
                  {exNode && (
                    <div className="mt-1 text-sm text-black/70 line-clamp-3">
                      {isRichText(exNode)
                        ? documentToReactComponents(exNode)
                        : <p>{exText}</p>}
                    </div>
                  )}
                  <div className="mt-2 text-xs text-black/50">
                    {(it?.fields?.date || it?.fields?.publishedAt) && (
                      <span>{it.fields.date || it.fields.publishedAt}</span>
                    )}
                    {it?.fields?.time && <span> • {it.fields.time}</span>}
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
      <div className="mx-auto w-full max-w-[1488px] px-6 md:px-8">
        {/* top row */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-[70px]">
          {/* featured left */}
          <a href={hrefOf(first)} className="block w-full md:max-w-[716px]">
            <div className="relative rounded-[24px] overflow-hidden w-[716px] max-w-full h-[381px] bg-neutral-200">
              {imageUrlOf(first) && (
                <Image
                  src={imageUrlOf(first)}
                  alt={titleOf(first)}
                  fill
                  className="object-cover"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              {/* centered title */}
              <div className="absolute inset-0 flex items-center justify-center px-7 text-center">
                <h3 className="text-white font-normal text-[40px] leading-[56px]">
                  {titleOf(first)}
                </h3>
              </div>
            </div>
          </a>

          {/* right meta */}
          <div className="flex-1 min-w-0 flex justify-end flex-col">
            {(first?.fields?.date || first?.fields?.publishedAt || first?.fields?.time) && (
              <div className="text-[12px] text-black/60 mb-4">
                {first?.fields?.date || first?.fields?.publishedAt}
                {first?.fields?.time ? ` • ${first.fields.time}` : ""}
              </div>
            )}

            {/* Excerpt (Rich Text or plain string) */}
            {firstExcerptNode && (
              <div className="text-[24px] leading-[32px] text-black/80 pb-4 border-b border-black/10 py-10">
                {isRichText(firstExcerptNode)
                  ? documentToReactComponents(firstExcerptNode)
                  : <p>{firstExcerptText}</p>}
              </div>
            )}

            {/* Tags under the featured post – pill style to match category chips */}
            {tagsOf(first).length > 0 && (
            <div className="mt-6 flex flex-wrap gap-[11.25px]">
                {tagsOf(first).map((t, i) => (
                <span
                    key={`${t}-${i}`}
                    className="
                    inline-flex h-[33.75px] items-center justify-center
                    rounded-[22.5px] border border-[#F2F2F2]
                    px-[15.75px]
                    text-[13.5px] leading-[20px] font-normal text-[#141414]
                    shadow-[0_4.5px_9px_rgba(0,0,0,0.03),0_5.625px_9px_rgba(0,0,0,0.06)]
                    bg-white/0
                    "
                >
                    {t}
                </span>
                ))}
            </div>
            )}


            <div className="flex items-center justify-between">
              <div />
              <a
                href={hrefOf(first)}
                className="inline-flex items-center gap-2 text-[14px] leading-[20px]"
              >
                Learn more <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* bottom cards */}
        {rest.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((it) => {
              const exNode = getExcerptField(it?.fields);
              const exText = isRichText(exNode) ? "" : toPlainText(exNode);
              return (
                <a key={it?.sys?.id} href={hrefOf(it)} className="block">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-neutral-200">
                    {imageUrlOf(it) && (
                      <Image
                        src={imageUrlOf(it)}
                        alt={titleOf(it)}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <h4 className="mt-3 text-[16px] leading-[22px] font-medium">
                    {titleOf(it)}
                  </h4>
                  {exNode && (
                    <div className="mt-1 text-sm text-black/70 line-clamp-3">
                      {isRichText(exNode)
                        ? documentToReactComponents(exNode)
                        : <p>{exText}</p>}
                    </div>
                  )}
                  <div className="mt-2 text-xs text-black/50">
                    {(it?.fields?.date || it?.fields?.publishedAt) && (
                      <span>{it.fields.date || it.fields.publishedAt}</span>
                    )}
                    {it?.fields?.time && <span> • {it.fields.time}</span>}
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
      <div className="mx-auto w-full max-w-[1488px] px-6 md:px-8">
        {/* top row */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-[70px]">
          {/* featured left */}
          <a href={hrefOf(first)} className="block w-full md:max-w-[716px]">
            <div className="relative rounded-[24px] overflow-hidden w-[716px] max-w-full h-[381px] bg-neutral-200">
              {imageUrlOf(first) && (
                <Image
                  src={imageUrlOf(first)}
                  alt={titleOf(first)}
                  fill
                  className="object-cover"
                  priority
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              {/* centered title */}
              <div className="absolute inset-0 flex items-center justify-center px-7 text-center">
                <h3 className="text-white font-normal text-[40px] leading-[56px]">
                  {titleOf(first)}
                </h3>
              </div>
            </div>
          </a>

          {/* right meta */}
          <div className="flex-1 min-w-0 flex justify-end flex-col">
            {(first?.fields?.date || first?.fields?.publishedAt || first?.fields?.time) && (
              <div className="text-[12px] text-black/60 mb-4">
                {first?.fields?.date || first?.fields?.publishedAt}
                {first?.fields?.time ? ` • ${first.fields.time}` : ""}
              </div>
            )}

            {/* Excerpt (Rich Text or plain string) */}
            {firstExcerptNode && (
              <div className="text-[24px] leading-[32px] text-black/80 pb-4 border-b border-black/10 py-10">
                {isRichText(firstExcerptNode)
                  ? documentToReactComponents(firstExcerptNode)
                  : <p>{firstExcerptText}</p>}
              </div>
            )}

            {/* Tags under the featured post – pill style to match category chips */}
            {tagsOf(first).length > 0 && (
            <div className="mt-6 flex flex-wrap gap-[11.25px]">
                {tagsOf(first).map((t, i) => (
                <span
                    key={`${t}-${i}`}
                    className="
                    inline-flex h-[33.75px] items-center justify-center
                    rounded-[22.5px] border border-[#F2F2F2]
                    px-[15.75px]
                    text-[13.5px] leading-[20px] font-normal text-[#141414]
                    shadow-[0_4.5px_9px_rgba(0,0,0,0.03),0_5.625px_9px_rgba(0,0,0,0.06)]
                    bg-white/0
                    "
                >
                    {t}
                </span>
                ))}
            </div>
            )}


            <div className="flex items-center justify-between">
              <div />
              <a
                href={hrefOf(first)}
                className="inline-flex items-center gap-2 text-[14px] leading-[20px]"
              >
                Learn more <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* bottom cards */}
        {rest.length > 0 && (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((it) => {
              const exNode = getExcerptField(it?.fields);
              const exText = isRichText(exNode) ? "" : toPlainText(exNode);
              return (
                <a key={it?.sys?.id} href={hrefOf(it)} className="block">
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-neutral-200">
                    {imageUrlOf(it) && (
                      <Image
                        src={imageUrlOf(it)}
                        alt={titleOf(it)}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <h4 className="mt-3 text-[16px] leading-[22px] font-medium">
                    {titleOf(it)}
                  </h4>
                  {exNode && (
                    <div className="mt-1 text-sm text-black/70 line-clamp-3">
                      {isRichText(exNode)
                        ? documentToReactComponents(exNode)
                        : <p>{exText}</p>}
                    </div>
                  )}
                  <div className="mt-2 text-xs text-black/50">
                    {(it?.fields?.date || it?.fields?.publishedAt) && (
                      <span>{it.fields.date || it.fields.publishedAt}</span>
                    )}
                    {it?.fields?.time && <span> • {it.fields.time}</span>}
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
