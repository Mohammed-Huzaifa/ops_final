"use client";

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import ContactModal from './ContactModal'

export default function Footer({ locale, data }) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  return (
    <footer className="relative bg-white text-black overflow-x-hidden">
      {/* ===================== MOBILE (<= lg) ===================== */}
      <div className="lg:hidden w-full px-4 py-10">
        {/* Row 1: Video + Connect */}
        <div className="flex items-start gap-4">
          {/* Video logo */}
          <div className="relative w-[120px] h-[200px] shrink-0 -mt-2 overflow-hidden">
            <video
              src="/assets/videos/mask.mp4" type="video/mp4" 
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover
                         transform-gpu scale-[1.5] origin-center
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

          {/* Connect with Us next to video */}
          <div className="flex-1 mt-3 ml-6">
            <h4 className="text-[18px] font-bold mb-4">
              {data.menu[5].fields.heading}
            </h4>
            <p className="text-[14px] text-gray-700 mb-3">
              {data.menu[5].fields.subheading}
            </p>
            <div className="flex items-center gap-4">
              {(data.menu[5].fields.socialIcons ?? []).map((icon, i) => {
                const raw = data.menu[5].fields.links?.[i]?.fields?.url || '#';
                const isEmail = raw && !raw.startsWith('http') && !raw.startsWith('/') && raw.includes('@');
                const href = isEmail ? `mailto:${raw}` : raw;
                
                if (isEmail) {
                  return (
                    <button
                      key={i}
                      onClick={() => setIsContactModalOpen(true)}
                      className="cursor-pointer"
                    >
                      <Image
                        src={`https:${icon.fields.file.url}`}
                        alt={icon.fields.title || 'social-icon'}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </button>
                  );
                }
                
                return (
                  <Link
                    key={i}
                    href={href}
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
                );
              })}
            </div>
          </div>
        </div>

        {/* Rows 2–5 */}
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10">
          {/* Solutions */}
          <div>
            <h4 className="text-[18px] font-bold mb-2">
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
          </div>

          {/* AI */}
          <div>
            <h4 className="text-[18px] font-bold mb-2">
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
          </div>

          {/* Industries (full width) */}
          <div className="col-span-2">
            <h4 className="text-[18px] font-bold mb-2">
              {data.menu[3].fields.heading}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {data.menu[3].fields.links.map((item, i) => (
                <li key={i}>
                  <Link href={item.fields.url} className="text-[14px]">
                    {item.fields.heading}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="text-[18px] font-bold mb-2">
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

          {/* Insights */}
          <div>
            <h4 className="text-[18px] font-bold mb-2">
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
          </div>

          {/* About (full width) */}
          <div className="col-span-2">
            <h4 className="text-[18px] font-bold mb-2">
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

      {/* ===================== DESKTOP (>= lg) ===================== */}
      <div className="hidden lg:block">
        <div className="w-full px-0 py-12">
          <div className="flex w-full items-start justify-between">
            {/* LEFT: Video + Connect */}
            <div className="relative w-[225px] h-auto lg:ml-24">
              <div className="relative w-[225px] h-[374px] overflow-hidden -mt-8">
                <video
                  src="/assets/videos/mask.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover
                             transform-gpu scale-[1.30] origin-center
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

              <div className="mt-10 ml-6">
                <h4 className="text-[20px] font-bold leading-[30px] mb-2">
                  {data.menu[5].fields.heading}
                </h4>
                <p className="text-[14px] text-gray-700 mb-3">
                  {data.menu[5].fields.subheading}
                </p>
                <div className="flex items-center gap-4">
                  {(data.menu[5].fields.socialIcons ?? []).map((icon, i) => {
                    const raw = data.menu[5].fields.links?.[i]?.fields?.url || '#';
                    const isEmail = raw && !raw.startsWith('http') && !raw.startsWith('/') && raw.includes('@');
                    const href = isEmail ? `mailto:${raw}` : raw;
                    
                    if (isEmail) {
                      return (
                        <button
                          key={i}
                          onClick={() => setIsContactModalOpen(true)}
                          className="cursor-pointer"
                        >
                          <Image
                            src={`https:${icon.fields.file.url}`}
                            alt={icon.fields.title || 'social-icon'}
                            width={24}
                            height={24}
                            className="object-contain"
                          />
                        </button>
                      );
                    }
                    
                    return (
                      <Link
                        key={i}
                        href={href}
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
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Menus at right edge */}
            <div className="flex-1">
              <div className="ml-auto mr-0 pr-0 w-max grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                {/* Column 1: Solutions + AI + Partners */}
                <div>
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
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        contactData={{}}
      />
    </footer>
  )
}
