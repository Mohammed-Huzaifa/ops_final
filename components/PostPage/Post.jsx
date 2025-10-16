'use client'
import { parse, format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import RichTextRenderer from "../RichTextRenderer";
import { useState, useEffect, useRef } from "react";

export default function Post({ currentData }) {
  const [isEbookModalOpen, setIsEbookModalOpen] = useState(false);
  const ebookContainerRef = useRef(null);

  // Early return if no data
  if (!currentData) {
    return (
      <div className="mt-[100px] overflow-hidden">
        <div className="h-screen flex items-center justify-center">
          <p>Loading post data...</p>
        </div>
      </div>
    );
  }

  const data = currentData;
  const rawDate = data?.date; // "18/11/2023"

  // Function to execute HubSpot form script
  const executeHubSpotScript = (scriptContent) => {
    if (!scriptContent || !ebookContainerRef.current) return;

    // Clear previous content
    ebookContainerRef.current.innerHTML = '';

    // Create a script element for the external script
    const externalScript = document.createElement('script');
    externalScript.src = '//js.hsforms.net/forms/embed/v2.js';
    externalScript.async = true;
    externalScript.defer = true;

    // Create a script element for the form creation
    const formScript = document.createElement('script');
    formScript.textContent = `
      hbspt.forms.create({
        portalId: "6237410",
        formId: "339c0205-fa9e-4f56-9858-8d4c4f1689e5",
        region: "na1",
        target: "#hubspot-form-container"
      });
    `;

    // Wait for external script to load before executing form script
    externalScript.onload = () => {
      ebookContainerRef.current.appendChild(formScript);
    };

    // Add external script to head
    document.head.appendChild(externalScript);

    // Cleanup function
    return () => {
      if (externalScript.parentNode) {
        externalScript.parentNode.removeChild(externalScript);
      }
      if (formScript.parentNode) {
        formScript.parentNode.removeChild(formScript);
      }
    };
  };

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isEbookModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isEbookModalOpen]);

  // Execute script when modal opens
  useEffect(() => {
    if (isEbookModalOpen && data?.eBookIframe) {
      const cleanup = executeHubSpotScript(data.eBookIframe);
      return cleanup;
    }
  }, [isEbookModalOpen, data?.eBookIframe]);

  // Safe date parsing with fallback for ISO format
  let formattedDate = "No date";
  if (rawDate) {
    try {
      // Handle ISO date format (2025-09-30T17:42:56.248Z)
      const dateObj = new Date(rawDate);
      if (!isNaN(dateObj.getTime())) {
        formattedDate = format(dateObj, "MMM dd, yyyy");
      } else {
        // Fallback to original parsing for dd/MM/yyyy format
        const parsedDate = parse(rawDate, "dd/MM/yyyy", new Date());
        formattedDate = format(parsedDate, "MMM dd, yyyy");
      }
    } catch (error) {
      console.warn("Date parsing failed:", error);
      formattedDate = rawDate; // fallback to original string
    }
  }

  return (
    <div
      style={{
        fontFamily: "TestSohne, sans-serif",
      }}
      className="mt-[100px] overflow-hidden"
    >
      <section className="h-content w-screen px-8 mb-[87px]">
        <div className="pt-[58px] max-lg:pt-[28px] mx-auto h-full w-full max-w-[1900px] flex flex-col items-start justify-center">
          <div className="mb-[32px] max-lg:mb-[10px] text-[16px] max-lg:text-[14px] leading-[20px] max-lg:leading-[18px]">
            <span className="text-[#7A7A7A]">
              Insights
              {data?.categoriesList?.[0] && (
                <>
                  {" / "}
                  <Link
                    className="text-black underline"
                    href={`/insights?tag=${data.categoriesList[0]}`}
                  >
                    {data.categoriesList[0]}
                  </Link>
                </>
              )}
            </span>
          </div>
        </div>

        <div
          className="mx-auto px-[124px] max-xl:px-6 flex flex-col justify-start pt-[64px] max-xl:pt-[28px] pb-[36px] max-xl:pb-[30px] relative w-full rounded-[32px] xl:h-full max-xl:h-full lg:items-start max-lg:items-center lg:!py-24 max-w-[1900px]"
          style={{
            backgroundImage: 'url("/assets/images/postBackground.png")',
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          {/* Content container with max-width constraint */}
          <div className="w-full max-w-[700px] lg:max-w-[66%] lg:self-start max-lg:self-center">
            {data?.postTitle && (
              <h1 className="lg:text-start max-lg:text-center text-[60px] max-xl:text-[48px] max-lg:text-[32px] max-md:text-[28px] leading-[135%] max-xl:leading-[52px] max-lg:leading-[40px] max-md:leading-[36px] !font-[300] text-white">
                {data.postTitle}
              </h1>
            )}
          </div>

          {/* Tags section - positioned at top on desktop, below header on mobile */}
          {data?.tagsList && data.tagsList.length > 0 && (
            <div className="w-full max-w-[700px] lg:max-w-[66%] lg:self-start max-lg:self-center mt-6 lg:mt-0 lg:absolute lg:top-[54px] lg:left-[24px] lg:mb-8 xl:left-[124px] max-xl:left-6 lg:z-10">
              <div className="flex flex-wrap items-center gap-3 mb-10 max-xl:mb-[10px] lg:justify-start max-lg:justify-center">
                {data.tagsList.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center justify-center h-[33.75px] px-[15.75px] rounded-[22.5px] border border-[#F2F2F2] bg-black text-white text-[14px] leading-[150%] font-normal flex-shrink-0"
                    style={{
                      fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="absolute right-[50px] max-xl:right-[30px] max-lg:right-[20px] bottom-[34px] max-xl:bottom-[15px] max-lg:bottom-[10px] text-[20px] max-xl:text-[12px] max-lg:text-[10px] leading-[30px] max-lg:leading-[16px] font-[300] text-white">
            {formattedDate}
          </div>
        </div>

        <div className="mt-16 max-xl:mt-[30px] max-lg:mt-[20px] xl:pt-[22px] max-lg:pt-[16px] mx-auto h-full w-full max-w-[1240px] px-4 max-lg:px-2">
          <RichTextRenderer 
            content={data?.contents} 
            youTubeVideos={data?.youTubeVideos}
            mediaTextImages={data?.images}
            youTubeVideoUrl={data?.youTubeVideoUrl}
          />
        </div>

        <div className="mt-[120px] max-xl:mt-10 mx-auto h-full w-full flex max-xl:flex-col max-xl:gap-[74px] items-center justify-between max-w-[1542px]">
          <div>
            {data?.eBookCta && data?.eBookIframe && (
              <button 
                onClick={() => setIsEbookModalOpen(true)}
                className="flex items-center gap-[26px] text-[24px] max-xl:text-[18px] leading-[30px] font-[300] group"
              >
                <p
                  className="
      relative inline-block
      after:content-['']
      after:absolute
      after:left-0
      after:bottom-[-4px]
      after:h-[2px]
      after:w-0
      after:bg-[linear-gradient(268deg,#CBDDE6_1.48%,#78B8D3_98.53%)]
      after:transition-all
      after:duration-500
      group-hover:after:w-full
    "
                >
                  {data.eBookCta}
                </p>
                <Image
                  width={24}
                  height={24}
                  className="object-contain shrink-0"
                  src="/assets/images/download.png"
                  alt=""
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
          {data?.categories?.[0]?.fields?.categorySlug ? (
            <Link
              href={`/insights/cat=${data.categories[0].fields.categorySlug}`}
              className="max-xl:self-end flex items-center gap-[26px] text-[24px] max-xl:text-[18px] leading-[30px] font-[300] group"
            >
              <Image
                width={24}
                height={24}
                className="object-contain rotate-[180deg] shrink-0"
                src="/assets/images/arrow-right.png"
                alt=""
                aria-hidden="true"
              />
              <p
                className="
      relative inline-block
      after:content-['']
      after:absolute
      after:left-0
      after:bottom-[-4px]
      after:h-[2px]
      after:w-0
      after:bg-[linear-gradient(268deg,#CBDDE6_1.48%,#78B8D3_98.53%)]
      after:transition-all
      after:duration-500
      group-hover:after:w-full
    "
              >
                Back to Blog
              </p>
            </Link>
          ) : (
            <Link
              href="/insights"
              className="max-xl:self-end flex items-center gap-[26px] text-[24px] max-xl:text-[18px] leading-[30px] font-[300] group"
            >
              <Image
                width={24}
                height={24}
                className="object-contain rotate-[180deg] shrink-0"
                src="/assets/images/arrow-right.png"
                alt=""
                aria-hidden="true"
              />
              <p
                className="
      relative inline-block
      after:content-['']
      after:absolute
      after:left-0
      after:bottom-[-4px]
      after:h-[2px]
      after:w-0
      after:bg-[linear-gradient(268deg,#CBDDE6_1.48%,#78B8D3_98.53%)]
      after:transition-all
      after:duration-500
      group-hover:after:w-full
    "
              >
                Back to Blog
              </p>
            </Link>
          )}
        </div>
      </section>

      {/* eBook Modal */}
      {isEbookModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 pt-[100px]"
          onClick={() => setIsEbookModalOpen(false)}
        >
          <div 
            className="relative bg-white rounded-lg max-w-4xl w-full mx-4 max-h-[calc(90vh-100px)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setIsEbookModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Modal content */}
            <div className="h-full overflow-y-auto overflow-x-hidden p-6">
              {data?.eBookIframe ? (
                <div className="w-full min-h-[600px]">
                  <div 
                    ref={ebookContainerRef}
                    id="hubspot-form-container"
                    className="w-full"
                  />
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p>eBook content not available</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}