'use client';
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS, INLINES, MARKS } from "@contentful/rich-text-types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ContactModal from "./ContactModal";

// Function to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  
  // Handle various YouTube URL formats
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }
  
  return null;
}

// Function to create options with video data
function createOptions(videoUrl, onContactClick) {
  return {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (node, children) => (
      <p
        className="mb-6 text-[16px] leading-[150%] text-[#141414] last:mb-0 font-[300]"
        style={{ fontFamily: "TestSöhne, sans-serif" }}
      >
        {children}
      </p>
    ),
    [BLOCKS.HEADING_1]: (node, children) => (
      <h1
        className="mb-8 text-[32px] leading-[135%] max-md:leading-[150%] font-[300] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </h1>
    ),
    [BLOCKS.HEADING_2]: (node, children) => (
      <h2
        className="mb-6 text-[24px] leading-[135%] font-[300] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </h2>
    ),
    [BLOCKS.HEADING_3]: (node, children) => (
      <h3
        className="mb-5 text-[24px] leading-[135%] font-[300] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </h3>
    ),
    [BLOCKS.HEADING_4]: (node, children) => (
      <h4
        className="mb-4 text-[24px] leading-[135%] font-[300] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </h4>
    ),
    [BLOCKS.HEADING_5]: (node, children) => (
      <h5
        className="mb-3 text-[24px] leading-[135%] font-[300] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </h5>
    ),
    [BLOCKS.HEADING_6]: (node, children) => (
      <h6
        className="mb-3 text-[24px] leading-[135%] font-[300] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </h6>
    ),
    [BLOCKS.UL_LIST]: (node, children) => (
      <ul
        className="mb-6 ml-12 max-lg:ml-8 max-md:ml-6 space-y-3 list-disc font-[300]"
        style={{ fontFamily: "TestSöhne, sans-serif" }}
      >
        {children}
      </ul>
    ),
    [BLOCKS.OL_LIST]: (node, children) => (
      <ol
        className="mb-6 ml-12 max-lg:ml-8 max-md:ml-6 space-y-3 list-decimal font-[300]"
        style={{ fontFamily: "TestSöhne, sans-serif" }}
      >
        {children}
      </ol>
    ),
    [BLOCKS.LIST_ITEM]: (node, children) => (
      <li
        className="text-[16px] leading-[150%] max-lg:leading-[24px] text-[#141414]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </li>
    ),
    [BLOCKS.QUOTE]: (node, children) => (
      <blockquote
        className="mb-6 pl-6 border-l-4 border-[#217598] italic text-[#666] text-[16px] leading-[150%]"
        style={{ fontFamily: "TestSohne, sans-serif" }}
      >
        {children}
      </blockquote>
    ),
    [BLOCKS.HR]: () => (
      <hr className="my-8 border-0 h-px bg-gradient-to-r from-[#5B93E4] to-transparent" />
    ),
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const { file, title } = node.data.target.fields;
      const imageUrl = `https:${file.url}`;
      const { width, height } = file.details.image;

      return (
        <div className="my-8">
          <Image
            src={imageUrl}
            alt={title || "Content image"}
            width={width}
            height={height}
            className="w-full h-auto rounded-lg"
            style={{ maxWidth: "100%", height: "auto" }}
          />
          {title && (
            <p
              className="mt-2 text-sm text-[#666] text-center italic"
              style={{ fontFamily: "TestSohne, sans-serif" }}
            >
              {title}
            </p>
          )}
        </div>
      );
    },
    [INLINES.HYPERLINK]: (node, children) => {
      const url = node.data.uri;
      
      // Check if this is a contact link
      if (url === '/contact' || url === 'https://opsguru.com/contact' || url.includes('/contact')) {
        return (
          <button
            onClick={onContactClick}
            className="text-[#217598] underline hover:text-[#1a5a7a] transition-colors duration-200 cursor-pointer bg-transparent border-none p-0"
          >
            {children}
          </button>
        );
      }
      
      // Regular link
      return (
        <Link
          href={url}
          className="text-[#217598] underline hover:text-[#1a5a7a] transition-colors duration-200"
          target={url.startsWith("http") ? "_blank" : undefined}
          rel={
            url.startsWith("http") ? "noopener noreferrer" : undefined
          }
        >
          {children}
        </Link>
      );
    },
  },
  renderMark: {
    bold: (text) => <strong className="font-[400]">{text}</strong>,
    italic: (text) => <em className="italic">{text}</em>,
    underline: (text) => <span className="underline">{text}</span>,
    code: (text) => (
      <code className="bg-[#f5f5f5] px-2 py-1 rounded text-[14px] font-mono text-[#141414]">
        {text}
      </code>
    ),
  },
  renderText: (text) => {
    // Check if this text contains the video insertion marker
    if (text.includes('[#insert-video]') && videoUrl) {
      console.log('videoUrl', videoUrl);
      const embedUrl = getYouTubeEmbedUrl(videoUrl);
      if (embedUrl) {
        const parts = text.split('[#insert-video]');
        return (
          <>
            {parts[0]}
            <div className="my-8 w-full">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={embedUrl}
                  title="YouTube video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full rounded-lg"
                />
              </div>
            </div>
            {parts[1]}
          </>
        );
      }
    }
    return text;
  },
};
}

export default function RichTextRenderer({ content, videoUrl, locale = "en-US" }) {
  if (!content) return null;

  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const options = createOptions(videoUrl, handleContactClick);

  return (
    <>
      <div className="prose prose-lg max-w-none">
        {documentToReactComponents(content, options)}
      </div>
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        contactData={{}}
      />
    </>
  );
}
