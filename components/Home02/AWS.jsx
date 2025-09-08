// /components/Home02/AWS.jsx
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AWS({ awsData }) {
  if (!awsData) return null;

  const {
    heading,
    subheading,
    partnerCtas,
    partnerBox,
    partnerLogo,
    partners: partnersRaw,
  } = awsData;

  const boxUrl = partnerBox?.fields?.file?.url;
  const logoUrl = partnerLogo?.fields?.file?.url;

  // Parse "Partners" (comma-separated string or array)
  const partners = Array.isArray(partnersRaw)
    ? partnersRaw
    : typeof partnersRaw === "string"
    ? partnersRaw
        .split(",")
        .map((s) => s.replace(/^["']|["']$/g, "").trim())
        .filter(Boolean)
    : [];

  const renderField = (field, className) => {
    if (!field) return null;
    if (typeof field === "string") return <span className={className}>{field}</span>;
    if (typeof field === "object" && field.nodeType) {
      return <div className={className}>{documentToReactComponents(field)}</div>;
    }
    return null;
  };

  return (
    <div className="mx-auto w-[1371px] h-[542px] max-w-full px-6 sm:px-12 flex flex-col justify-center">
      {/* Heading + Subheading */}
      <div className="flex flex-col items-start gap-[28px] w-[969px] h-[214px]">
        <h2
          className="font-light text-[60px] leading-[72px] text-white"
          style={{ fontFamily: "TestSohne, sans-serif" }}
        >
          {typeof heading === "string" && heading.includes("Services Partner") ? (
            <>
              {heading.split("Services Partner")[0].trim()}{" "}
              <span className="block">Services Partner</span>
            </>
          ) : (
            renderField(heading)
          )}
        </h2>

        {renderField(
          subheading,
          "font-soehne font-normal text-[24px] leading-[34px] text-[#E6E6E6] whitespace-pre-line"
        )}
      </div>

      {/* Badges row (CTAs). Partner label is INSIDE each badge, at the TOP. */}
      <div className="mt-[54px]">
        <div className="flex items-center gap-[76.59px] w-[1258px] h-[146px]">
          {(partnerCtas || []).map((cta, i) => (
            <div key={i} className="flex flex-col items-center justify-start text-center">
              <div className="relative w-[145px] h-[145px]">
                {boxUrl && (
                  <Image
                    src={`https:${boxUrl}`}
                    alt="Partner Box"
                    fill
                    className="object-contain"
                  />
                )}

                {logoUrl && (
                  <Image
                    src={`https:${logoUrl}`}
                    alt="AWS Logo"
                    fill
                    className="object-contain p-10 -translate-y-8 -translate-x-4 transform"
                  />
                )}

                {/* NEW: Partner label inside the badge (top) */}
                {partners[i] && (
                  <div className="absolute inset-x-0 top-[8px] flex justify-center px-2">
                    <span
                      className="text-black text-xl leading-[15px] text-center max-w-[145px] translate-y-16"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {partners[i]}
                    </span>
                  </div>
                )}

                {/* Existing CTA caption inside the badge (bottom) */}
                {cta && (
                  <div className="absolute inset-x-0 bottom-[8px] flex justify-center px-2">
                    <span
                      className="text-black text-[12px] leading-[15px] text-right max-w-[145px] -translate-y-3"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {cta}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
