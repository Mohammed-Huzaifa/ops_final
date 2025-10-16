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

// Convert size keyword to Tailwind class
function getSizeClass(size, viewport) {
  const prefix = viewport === 'mobile' ? '' : 'md:';
  
  const sizeMap = {
    full: `${prefix}w-full`,
    large: `${prefix}w-2/3`,
    medium: `${prefix}w-1/2`,
    small: `${prefix}w-1/3`,
  };
  
  return sizeMap[size] || `${prefix}w-full`;
}


// Parse image sizing syntax: [#image1:mobile-full,desktop-small]
function parseImageSizing(sizeString) {
  if (!sizeString) {
    return { mobile: 'full', desktop: 'full' };
  }
  
  // Split by comma to get mobile and desktop parts
  const parts = sizeString.split(',');
  
  if (parts.length === 2) {
    // Extract size from "mobile-full" and "desktop-small"
    const mobileSize = parts[0].replace('mobile-', '').trim();
    const desktopSize = parts[1].replace('desktop-', '').trim();
    
    return {
      mobile: mobileSize,
      desktop: desktopSize
    };
  }
  
  // If format is incorrect, default to full width
  return {
    mobile: 'full',
    desktop: 'full'
  };
}

// Get combined responsive class names
function getResponsiveImageClasses(mobile, desktop) {
  const mobileClass = getSizeClass(mobile, 'mobile');
  const desktopClass = getSizeClass(desktop, 'desktop');
  
  // Center images that aren't full width
  const centerClass = (mobile !== 'full' || desktop !== 'full') ? 'mx-auto' : '';
  
  return `${mobileClass} ${desktopClass} ${centerClass}`.trim();
}

// Function to create options with video and image data
function createOptions(youTubeVideos, mediaTextImages, onContactClick, legacyVideoUrl) {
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
      
      return (
        <Link
          href={url}
          className="text-[#217598] underline hover:text-[#1a5a7a] transition-colors duration-200"
          target={url.startsWith("http") ? "_blank" : undefined}
          rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </Link>
      );
    },
  },
  renderMark: {
    [MARKS.BOLD]: (text) => <strong className="font-[400]">{text}</strong>,
    [MARKS.ITALIC]: (text) => <em className="italic">{text}</em>,
    [MARKS.UNDERLINE]: (text) => <span className="underline">{text}</span>,
    [MARKS.CODE]: (text) => (
      <code className="bg-[#f5f5f5] px-2 py-1 rounded text-[14px] font-mono text-[#141414]">
        {text}
      </code>
    ),
  },
  renderText: (text) => {
    // Check for video markers - support both old and new formats
    const videoMarkers = ['[#video1]', '[#video2]', '[#video3]', '[#insert-video]'];
    const foundVideoMarkers = videoMarkers.filter(marker => text.includes(marker));
    
    // Check for image markers: [#image1] or [#image1:mobile-full,desktop-small]
    const imageMarkerRegex = /\[#image(\d+)(?::([^\]]+))?\]/g;
    const imageMatches = [...text.matchAll(imageMarkerRegex)];
    
    // If we have videos or images, handle them
    if (foundVideoMarkers.length > 0 || imageMatches.length > 0) {
      let result = text;
      let replacements = [];
      
      // Handle video markers
      if (foundVideoMarkers.length > 0) {
        foundVideoMarkers.forEach((marker) => {
          let videoIndex = 0; // Default to first video
          let videoUrl = null;
          
          // Handle legacy [#insert-video] marker - default to first video
          if (marker === '[#insert-video]') {
            videoIndex = 0;
          } else {
            // Handle new format [#video1], [#video2], etc.
            videoIndex = parseInt(marker.replace('[#video', '').replace(']', '')) - 1;
          }
          
          // Try to get video from new videos array first
          if (youTubeVideos && youTubeVideos.length > 0 && youTubeVideos[videoIndex]) {
            const videoData = youTubeVideos[videoIndex];
            videoUrl = videoData?.fields?.heading;
          }
          // Fallback to legacy single video URL for [#insert-video] or if videos array is empty
          else if (marker === '[#insert-video]' && legacyVideoUrl) {
            videoUrl = legacyVideoUrl;
          }
          
          if (videoUrl) {
            const embedUrl = getYouTubeEmbedUrl(videoUrl);
            
            if (embedUrl) {
              const placeholder = `__VIDEO_${videoIndex}_${marker.replace(/[\[\]#]/g, '')}__`;
              result = result.replace(marker, placeholder);
              replacements.push({
                placeholder,
                element: (
                  <div key={`video-${videoIndex}-${marker.replace(/[\[\]#]/g, '')}`} className="my-8 w-full lg:px-[20%]">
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
                )
              });
            }
          }
        });
      }
      
      // Handle image markers
      if (imageMatches.length > 0 && mediaTextImages && mediaTextImages.length > 0) {
        imageMatches.forEach((match) => {
          const fullMarker = match[0]; // e.g., "[#image1:mobile-full,desktop-small]"
          const imageNumber = parseInt(match[1]); // e.g., "1"
          const sizeString = match[2]; // e.g., "mobile-full,desktop-small" or undefined
          
          // Get image by array index (imageNumber - 1)
          const imageIndex = imageNumber - 1;
          const imageData = mediaTextImages[imageIndex];
          
          if (imageData && imageData.fields?.media) {
            const mediaField = imageData.fields.media.fields;
            const imageUrl = `https:${mediaField.file.url}`;
            const { width, height } = mediaField.file.details.image;
            
            // Use heading for alt text, fall back to title or description
            const altText = imageData.fields?.heading || 
                           mediaField.title || 
                           imageData.fields?.description || 
                           "Content image";
            
            const description = imageData.fields?.description;
            
            // Parse sizing
            const { mobile, desktop } = parseImageSizing(sizeString);
            const sizeClasses = getResponsiveImageClasses(mobile, desktop);
            
            // Debug logging
            // console.log(`Image ${imageNumber} sizing:`, { 
            //   mobile, 
            //   desktop, 
            //   sizeClasses,
            //   mobileClass: getSizeClass(mobile, 'mobile'),
            //   desktopClass: getSizeClass(desktop, 'desktop')
            // });
            
            const placeholder = `__IMAGE_${imageNumber}_${mobile}_${desktop}__`;
            result = result.replace(fullMarker, placeholder);
            
            replacements.push({
              placeholder,
              element: (
                <div 
                  key={`image-${imageNumber}-${mobile}-${desktop}`} 
                  className={`my-8 ${sizeClasses}`}
                >
                  <Image
                    src={imageUrl}
                    alt={altText}
                    width={width}
                    height={height}
                    className="w-full h-auto rounded-lg"
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                  {description && (
                    <p
                      className="mt-2 text-sm text-[#666] text-center italic"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {description}
                    </p>
                  )}
                </div>
              )
            });
          }
        });
      }
      
      // Split by all placeholders and reconstruct
      if (replacements.length > 0) {
        const placeholderPattern = replacements
          .map(r => r.placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
          .join('|');
        const parts = result.split(new RegExp(`(${placeholderPattern})`));
        
        const finalResult = parts.map((part, index) => {
          const replacement = replacements.find(r => r.placeholder === part);
          if (replacement) {
            return replacement.element;
          }
          return part;
        });
        
        return <>{finalResult}</>;
      }
    }
    
    return text;
  },
};
}

export default function RichTextRenderer({ 
  content, 
  youTubeVideos, 
  mediaTextImages, 
  youTubeVideoUrl, // Legacy single video URL
  locale = "en-US" 
}) {
  if (!content) return null;

  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleContactClick = () => {
    setIsContactModalOpen(true);
  };

  const options = createOptions(youTubeVideos, mediaTextImages, handleContactClick, youTubeVideoUrl);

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