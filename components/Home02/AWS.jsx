// /components/Home02/AWS.jsx
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import Image from "next/image";

export default function AWS({ awsData }) {
  if (!awsData) return null;

  const { heading, subheading, partnerCtas, partnerBox, partnerLogo } = awsData;

  const boxUrl = partnerBox?.fields?.file?.url;
  const logoUrl = partnerLogo?.fields?.file?.url;

  const renderField = (field, className) => {
    if (!field) return null;
    if (typeof field === "string") return <span className={className}>{field}</span>;
    if (typeof field === "object" && field.nodeType) {
      return <div className={className}>{documentToReactComponents(field)}</div>;
    }
    return null;
  };

  return (
    // 1) OVERALL CONTENT
    <div className="mx-auto w-[1371px] h-[542px] max-w-full px-6 sm:px-12 flex flex-col justify-center">
      {/* 2) H2 + SUBHEADING (same div) */}
      <div className="flex flex-col items-start gap-[28px] w-[969px] h-[214px]">
        <h2
          className="
            font-soehneBreit font-light
            text-[60px] leading-[72px] text-white
          "
        >
          {typeof heading === "string" && heading.includes("Services Partner") ? (
            <>
              {heading.split("Services Partner")[0].trim()}{" "}
              <span className="block">Services Partner</span>
            </>
          ) : (
            // fallback: render as-is (supports rich text too)
            renderField(heading)
          )}
        </h2>
          {renderField(
            subheading,
            "font-soehne font-normal text-[24px] leading-[34px] text-[#E6E6E6] whitespace-pre-line"
          )}
      </div>

     {/* 3) BADGES ROW (comes AFTER the heading+subheading block) */}
      <div className="mt-[54px]">
        <div className="flex items-center gap-[76.59px] w-[1258px] h-[146px]">
          {(partnerCtas || []).map((cta, i) => (
            <div key={i} className="flex flex-col items-center justify-start text-center">
              {/* Badge: Partner Box + smaller, lifted Logo + caption ON image */}
              <div className="relative w-[145px] h-[145px]">
                {boxUrl && (
                  <Image
                    src={`https:${boxUrl}`}
                    alt="Partner Box"
                    fill
                    className="object-contain"
                  />
                )}

                {/* Logo: smaller + a little above (still on top of box) */}
                {logoUrl && (
                  <Image
                    src={`https:${logoUrl}`}
                    alt="AWS Logo"
                    fill
                    className="object-contain p-10 -translate-y-8 -translate-x-4 transform"
                  />
                )}

                {/* Caption ON image — no bg, black text */}
                {cta && (
                  <div className="absolute inset-x-0 bottom-[8px] flex justify-center px-2">
                    <span className="text-black text-sm leading-[20px] text-center max-w-[145px] -translate-y-4">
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
