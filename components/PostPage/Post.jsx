import { parse, format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import RichTextRenderer from "../RichTextRenderer";


export default function Post(currentData) {

    // Early return if no data
    if (!currentData?.currentData) {
        return (
            <div className="mt-[100px] overflow-hidden">
                <div className="h-screen flex items-center justify-center">
                    <p>Loading post data...</p>
                </div>
            </div>
        );
    }

     const data = currentData.currentData;
     const rawDate = data?.date; // "18/11/2023"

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
            fontFamily: "TestSohne, sans-serif"
        }}
        className="mt-[100px] overflow-hidden">
            <section className="h-content w-screen px-8 mb-[87px]">
                <div className="pt-[58px] max-lg:pt-[28px] mx-auto h-full w-full max-w-[1542px] flex flex-col items-start justify-center">
                    <div className="mb-[32px] max-lg:mb-[10px] text-[16px] max-lg:text-[14px] leading-[20px] max-lg:leading-[18px]">
                        <span className="text-[#7A7A7A]">Insights
                            {data?.categoriesList?.[0] && (
                                <>
                                    {' / '}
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
                        backgroundPosition: 'center',
                        backgroundSize: 'cover'
                    }}
                >
                    {/* Content container with max-width constraint */}
                    <div className="w-full max-w-[700px] lg:self-start max-lg:self-center">
                        {data?.tagsList && data.tagsList.length > 0 && (
                            <div className="flex items-center gap-3 mb-10 max-xl:mb-[10px] lg:justify-start max-lg:justify-center">
                                {data.tagsList.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="inline-flex items-center justify-center h-[33.75px] px-[15.75px] rounded-[22.5px] border border-[#F2F2F2] bg-black text-white text-[14px] leading-[150%] font-normal"
                                        style={{
                                            fontFamily: "Test Sohne Breit, TestSohne, sans-serif"
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {data?.postTitle && (
                            <h1 className="lg:text-start max-lg:text-center text-[60px] max-xl:text-[48px] max-lg:text-[32px] max-md:text-[28px] leading-[135%] max-xl:leading-[52px] max-lg:leading-[40px] max-md:leading-[36px] !font-[300] text-white">
                                {data.postTitle}
                            </h1>
                        )}
                    </div>

                    <div className="absolute right-[50px] max-xl:right-[30px] max-lg:right-[20px] bottom-[34px] max-xl:bottom-[15px] max-lg:bottom-[10px] text-[20px] max-xl:text-[12px] max-lg:text-[10px] leading-[30px] max-lg:leading-[16px] font-[300] text-white">
                        {formattedDate}
                    </div>
                </div>

                 <div className="mt-16 max-xl:mt-[30px] max-lg:mt-[20px] xl:pt-[22px] max-lg:pt-[16px] mx-auto h-full w-full max-w-[1240px] px-4 max-lg:px-2">
                     <RichTextRenderer content={data?.contents} videoUrl={data?.video} />
                 </div>

                <div className="mt-[120px] max-xl:mt-10 mx-auto h-full w-full flex max-xl:flex-col max-xl:gap-[74px] items-center justify-between max-w-[1542px]">
                    <div>
                        {data?.categories?.[0]?.fields?.category === "Ebooks" && (
                            <button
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
                                    Download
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
        </div >
    )
}