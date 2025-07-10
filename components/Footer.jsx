import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Footer({ locale, data }) {
  return (
    <>
      {/* MOBILE*/}
      <footer className="z-[99] bg-white text-black px-8 py-12 rounded-t-[32px] flex flex-col lg:hidden">
        <Image
          src={`https:${data.logo.fields.file.url}`}
          alt={"OpsGuru Logo"}
          width={135}
          height={30}
          className="w-[135px] h-[30px] mb-[78px]"
        />

        <div className='flex flex-col w-full'>
          <div className='flex flex-col gap-y-6 mb-[78px]'>
            <div className='text-[20px] font-bold leading-[34px]'>
              {data.menu[0].fields.heading}
            </div>

            <div className='w-full h-[1px] bg-black'></div>

            <div className='flex flex-col gap-y-4'>
              {data.menu[0].fields.links.map((item, index) => (
                <Link
                  href={`${item.fields.url}`}
                  key={index}
                  className='text-[14px]'
                >
                  {item.fields.heading}
                </Link>
              ))}
            </div>
          </div>

          <div className='flex flex-col gap-y-6 mb-[78px]'>
            <div className='text-[20px] font-bold leading-[34px]'>
              {data.menu[3].fields.heading}
            </div>

            <div className='w-full h-[1px] bg-black'></div>

            <div className='flex space-x-4'>
              <div className='w-1/2 flex flex-col gap-y-4'>
                {data.menu[3].fields.links.slice(0, 8).map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
              <div className='w-1/2 flex flex-col gap-y-4'>
                {data.menu[3].fields.links.slice(8, data.menu[3].fields.links.length).map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className='flex space-x-4'>
            <div className='w-1/2 flex flex-col gap-y-6 mb-[78px]'>
              <div className='text-[20px] font-bold leading-[34px]'>
                {data.menu[1].fields.heading}
              </div>

              <div className='w-full h-[1px] bg-black'></div>

              <div className='flex flex-col gap-y-4'>
                {data.menu[1].fields.links.map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
            </div>

            <div className='w-1/2 flex flex-col gap-y-6 mb-[78px]'>
              <div className='text-[20px] font-bold leading-[34px]'>
                {data.menu[2].fields.heading}
              </div>

              <div className='w-full h-[1px] bg-black'></div>

              <div className='flex flex-col gap-y-[22px]'>
                {data.menu[2].fields.links.map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className='flex flex-col gap-y-6 mb-[78px]'>
            <div className='text-[20px] font-bold leading-[34px]'>
              {data.menu[4].fields.heading}
            </div>

            <div className='w-full h-[1px] bg-black'></div>

            <div className='flex flex-col gap-y-4'>
              {data.menu[4].fields.links.map((item, index) => (
                <Link
                  href={`${item.fields.url}`}
                  key={index}
                  className='text-[14px]'
                >
                  {item.fields.heading}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-y-6 mb-[78px]">
            <div className="text-[20px] font-bold leading-[34px]">
              {data.menu[5].fields.heading}
            </div>

            <div className="w-full h-[1px] bg-black"></div>

            <div className="flex flex-col gap-y-4">
              <form
                className="flex w-full max-w-md rounded-[12px] text-[#141414] overflow-hidden border border-[#9E9E9E] shadow-sm"
                style={{
                  boxShadow: '0px 5px 16px -3px rgba(0, 0, 0, 0.1)'
                }}
              >
                <input
                  type="email"
                  placeholder={data.menu[5].fields.subheading}
                  className="flex-grow px-4 py-3 outline-none"
                />
                <button
                  type="submit"
                  className="px-4 flex items-center justify-center border-l border-[#9E9E9E]"
                >
                  <ArrowRight className="w-5 h-5 text-teal-700" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer >

      {/* DESKTOP */}
      <footer className="max-w-[1484px] mx-auto z-[99] bg-white text-black px-8 py-12 rounded-t-[32px] space-x-[80px] xl:space-x-[142px] flex max-lg:hidden">
        <Image
          src={`https:${data.logo.fields.file.url}`}
          alt={"OpsGuru Logo"}
          width={290}
          height={50}
          className="w-[290px] h-[50px] mb-[78px]"
        />

        <div className='w-full flex flex-col'>
          <div className='w-full flex items-start space-x-[56px] xl:space-x-[86px] justify-between'>
            <div className='w-1/3 flex flex-col gap-y-6 mb-[68px]'>
              <div className='text-[20px] font-bold leading-[34px]'>
                {data.menu[0].fields.heading}
              </div>

              <div className='w-full h-[1px] bg-black'></div>

              <div className='flex flex-col gap-y-4'>
                {data.menu[0].fields.links.map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
            </div>
            <div className='w-1/3 flex flex-col gap-y-6 mb-[68px]'>
              <div className='text-[20px] font-bold leading-[34px]'>
                {data.menu[1].fields.heading}
              </div>

              <div className='w-full h-[1px] bg-black'></div>

              <div className='flex flex-col gap-y-4'>
                {data.menu[1].fields.links.map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
            </div>
            <div className='w-1/3 flex flex-col gap-y-6 mb-[68px]'>
              <div className='text-[20px] font-bold leading-[34px]'>
                {data.menu[2].fields.heading}
              </div>

              <div className='w-full h-[1px] bg-black'></div>

              <div className='flex flex-col gap-y-4'>
                {data.menu[2].fields.links.map((item, index) => (
                  <Link
                    href={`${item.fields.url}`}
                    key={index}
                    className='text-[14px]'
                  >
                    {item.fields.heading}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className='w-full flex items-start space-x-[56px] xl:space-x-[86px] justify-between mb-[200px]'>
            <div className='w-[calc(66%_+_41px)] flex flex-col gap-y-6'>
              <div className='text-[20px] font-bold leading-[34px]'>
                {data.menu[3].fields.heading}
              </div>

              <div className='w-full h-[1px] bg-black'></div>

              <div className='flex space-x-[70px]'>
                <div className='w-1/2 flex flex-col gap-y-4'>
                  {data.menu[3].fields.links.slice(0, 8).map((item, index) => (
                    <Link
                      href={`${item.fields.url}`}
                      key={index}
                      className='text-[14px]'
                    >
                      {item.fields.heading}
                    </Link>
                  ))}
                </div>
                <div className='w-1/2 flex flex-col gap-y-4'>
                  {data.menu[3].fields.links.slice(8, data.menu[3].fields.links.length).map((item, index) => (
                    <Link
                      href={`${item.fields.url}`}
                      key={index}
                      className='text-[14px]'
                    >
                      {item.fields.heading}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className='w-[calc(35%_-_41px)] flex flex-col h-full justify-between gap-y-6 mb-[78px]'>
              <div className='flex flex-col justify-between gap-y-6'>
                <div className='text-[20px] font-bold leading-[34px]'>
                  {data.menu[4].fields.heading}
                </div>

                <div className='w-full h-[1px] bg-black'></div>

                <div className='flex flex-col gap-y-4'>
                  {data.menu[4].fields.links.map((item, index) => (
                    <Link
                      href={`${item.fields.url}`}
                      key={index}
                      className='text-[14px]'
                    >
                      {item.fields.heading}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-y-6">
                <div className="text-[20px] font-bold leading-[34px]">
                  {data.menu[5].fields.heading}
                </div>

                <div className="w-full h-[1px] bg-black"></div>

                <div className="flex flex-col gap-y-4">
                  <form
                    className="flex w-full max-w-md rounded-[12px] text-[#141414] overflow-hidden border border-[#9E9E9E] shadow-sm"
                    style={{
                      boxShadow: '0px 5px 16px -3px rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <input
                      type="email"
                      placeholder={data.menu[5].fields.subheading}
                      className="flex-grow px-4 py-3 outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 flex items-center justify-center border-l border-[#9E9E9E]"
                    >
                      <ArrowRight className="w-5 h-5 text-teal-700" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer >
    </>
  )
}