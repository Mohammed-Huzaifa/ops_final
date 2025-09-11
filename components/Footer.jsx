import Link from 'next/link'
import Image from 'next/image'

export default function Footer({ locale, data }) {
  return (
    <footer className="relative w-screen bg-white text-black overflow-x-hidden">
      {/* full-bleed container, no side padding */}
      <div className="w-screen px-0 py-12">
        {/* LEFT (logo/video) + RIGHT (menus) */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
          
          {/* LEFT: Logo with masked video – slightly inset from the left */}
          <div className="relative w-[225px] shrink-0 pl-6 md:pl-8 lg:pl-12 lg:ml-0">
            <div className="relative w-[225px] h-[374px]">
              <video
                src="/assets/videos/ogbgcenter.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover
                            transform-gpu scale-[1.70] origin-center
                           [mask-image:url('/assets/images/Gurulogo.png')]
                           [mask-repeat:no-repeat]
                           [mask-position:center]
                           [mask-size:contain]
                           [webkit-mask-image:url('/assets/images/Gurulogo.png')]
                           [webkit-mask-repeat:no-repeat]
                           [webkit-mask-position:center]
                           [webkit-mask-size:contain]"
              />
            </div>

            {/* Connect With Us */}
            <div className="mt-10">
              <h4 className="text-[20px] font-bold leading-[30px] mb-2">
                {data.menu[5].fields.heading}
              </h4>

              <p className="text-[14px] text-gray-700 mb-3">
                {data.menu[5].fields.subheading}
              </p>

              <div className="flex items-center gap-4">
                {data.menu[5].fields.socialIcons?.map((icon, i) => (
                  <Link
                    key={i}
                    href={icon.fields.file?.url ? `https:${icon.fields.file.url}` : '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src={`https:${icon.fields.file.url}`}
                      alt={icon.fields.title || 'social-icon'}
                      width={24}
                      height={24}
                      className="object-contain"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Menus – pushed to right edge */}
          <div className="flex-1 flex justify-end w-full">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 pr-0 mr-0">
              {/* Column 1: Solutions + AI + Partners */}
              <div>
                {/* Solutions */}
                <h4 className="text-[20px] font-bold leading-[30px] mb-2">
                  {data.menu[0].fields.heading}
                </h4>
                <ul className="space-y-2">
                  {data.menu[0].fields.links.map((item, i) => (
                    <li key={i}>
                      <Link href={item.fields.url} className="text-[14px]">
                        {item.fields.heading}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* AI */}
                <h4 className="text-[20px] font-bold leading-[30px] mt-6 mb-2">
                  {data.menu[6].fields.heading}
                </h4>
                <ul className="space-y-2">
                  {data.menu[6].fields.links.map((item, i) => (
                    <li key={i}>
                      <Link href={item.fields.url} className="text-[14px]">
                        {item.fields.heading}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Partners */}
                <h4 className="text-[20px] font-bold leading-[30px] mt-6 mb-2">
                  {data.menu[1].fields.heading}
                </h4>
                <ul className="space-y-2">
                  {data.menu[1].fields.links.map((item, i) => (
                    <li key={i}>
                      <Link href={item.fields.url} className="text-[14px]">
                        {item.fields.heading}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Industries */}
              <div className="col-span-2 md:col-span-1">
                <h4 className="text-[20px] font-bold leading-[30px] mb-2">
                  {data.menu[3].fields.heading}
                </h4>
                <ul className="space-y-2">
                  {data.menu[3].fields.links.map((item, i) => (
                    <li key={i}>
                      <Link href={item.fields.url} className="text-[14px]">
                        {item.fields.heading}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Insights + About */}
              <div>
                {/* Insights */}
                <h4 className="text-[20px] font-bold leading-[30px] mb-2">
                  {data.menu[2].fields.heading}
                </h4>
                <ul className="space-y-2">
                  {data.menu[2].fields.links.map((item, i) => (
                    <li key={i}>
                      <Link href={item.fields.url} className="text-[14px]">
                        {item.fields.heading}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* About */}
                <h4 className="text-[20px] font-bold leading-[30px] mt-6 mb-2">
                  {data.menu[4].fields.heading}
                </h4>
                <ul className="space-y-2">
                  {data.menu[4].fields.links.map((item, i) => (
                    <li key={i}>
                      <Link href={item.fields.url} className="text-[14px]">
                        {item.fields.heading}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  )
}
