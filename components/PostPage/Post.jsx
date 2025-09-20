import { parse, format } from "date-fns";
import Image from "next/image";
import Link from "next/link";

export default function Post(currentData) {
    console.log("POST PAGE", currentData)

    const rawDate = currentData.currentData.date; // "18/11/2023"

    // Parse string to Date (dd/MM/yyyy)
    const dateObj = parse(rawDate, "dd/MM/yyyy", new Date());

    // Format as "Apr 10, 2025"
    const formattedDate = format(dateObj, "MMM d, yyyy");

    return (
        <div className="mt-[135px] overflow-hidden">
            <section className="h-content w-screen px-8 mb-[87px]">
                <div className="pt-[58px] max-lg:pt-[28px] mx-auto h-full w-full max-w-[1542px] flex flex-col items-start justify-center">
                    <div className="mb-[72px] max-lg:mb-[30px] text-[16px] leading-[20px]">
                        <span className="text-[#7A7A7A]">Insights /
                            {' '}
                            <Link
                                className="text-black underline"
                                href={`/insights/cat=${currentData.currentData.categories[0].fields.categorySlug}`}
                            >
                                {currentData.currentData.categories[0].fields.category}
                            </Link>
                        </span>
                    </div>
                </div>

                <div
                    className="mx-auto px-[124px] max-xl:px-6 flex flex-col justify-start pt-[64px] max-xl:pt-[28px] pb-[36px] max-xl:pb-[30px] relative w-full rounded-[32px] xl:h-[390px] max-xl:h-[190px] max-w-[1900px]"
                    style={{
                        backgroundImage: 'url("/assets/images/postBackground.png")',
                        backgroundPosition: 'center',
                        backgroundSize: 'cover'
                    }}
                >
                    <div className="flex items-center gap-[12px] max-xl:gap-[6px] mb-10 max-xl:mb-[13px]">
                        {currentData.currentData.tags.map((item, index) => (
                            <div
                                key={index}
                                className="px-[20px] max-xl:px-2 h-[45px] max-xl:h-[21px] rounded-[30px] text-[18px] max-xl:text-[10px] leading-[45px] max-xl:leading-[21px] text-white font-[300]"
                                style={{
                                    border: '1.5px solid #F2F2F2',
                                    background: 'rgba(0, 0, 0, 0.00)',
                                    boxShadow: '0 6px 12px 0 rgba(0, 0, 0, 0.03), 7.5px 7.5px 12px 0 rgba(0, 0, 0, 0.05) inset'
                                }}
                            >
                                {item.fields.internalTitle}
                            </div>
                        ))}
                    </div>

                    <h1 className="max-w-[900px] text-start text-[60px] max-xl:text-[18px] leading-[110%] max-xl:leading-[28px] !font-[300] text-white">
                        {currentData.currentData.postTitle}
                    </h1>

                    <div className="absolute right-[50px] max-xl:right-[30px] bottom-[34px] max-xl:bottom-[15px] text-[20px] max-xl:text-[12px] leading-[30px] font-[300] text-white">
                        {formattedDate}
                    </div>
                </div>

                <div className="mt-16 max-xl:mt-[30px] xl:pt-[22px] mx-auto h-full w-full max-w-[1240px]">
                    {currentData.currentData.contents.content.map((item, idx) => (
                        <div
                            className="text-black"
                            key={idx}
                            dangerouslySetInnerHTML={{ __html: item.content[0].value }}
                        />
                    ))}
                </div>

                <div className="mt-[120px] max-xl:mt-10 mx-auto h-full w-full flex max-xl:flex-col max-xl:gap-[74px] items-center justify-between max-w-[1542px]">
                    <div>
                        {currentData.currentData.categories[0].fields.category === "Ebooks" && (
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
                    <Link
                        href={`/insights/cat=${currentData.currentData.categories[0].fields.categorySlug}`}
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

                </div>
            </section>
        </div >
    )
}