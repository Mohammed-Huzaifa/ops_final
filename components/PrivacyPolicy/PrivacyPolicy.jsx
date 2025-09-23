import RichTextRenderer from "../RichTextRenderer";

export default function PrivacyPolicy(currentData) {

    return (
        <div className="mt-[135px] overflow-hidden">
            <section className="h-content w-screen px-8 mb-[87px]">
                <div
                    className="mx-auto px-[124px] max-xl:px-6 flex flex-col justify-start pt-[64px] max-xl:pt-[28px] pb-[36px] max-xl:pb-[30px] relative w-full rounded-[32px] xl:h-[390px] max-xl:h-[190px] max-w-[1900px]"
                    style={{
                        backgroundImage: 'url("/assets/images/postBackground.png")',
                        backgroundPosition: 'center',
                        backgroundSize: 'cover'
                    }}
                >

                    <h1 className="max-w-[900px] text-start text-[60px] max-xl:text-[18px] leading-[110%] max-xl:leading-[28px] !font-[300] text-white">
                        {currentData.currentData.postTitle}
                    </h1>
                </div>

                <div className="mt-16 max-xl:mt-[30px] xl:pt-[22px] mx-auto h-full w-full max-w-[1240px]">
                    <RichTextRenderer content={currentData.currentData.contents} />
                </div>
            </section>
        </div >
    )
}