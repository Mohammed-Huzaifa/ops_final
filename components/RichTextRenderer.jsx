import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { BLOCKS, INLINES } from '@contentful/rich-text-types'
import Image from 'next/image'
import Link from 'next/link'

const options = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (node, children) => (
      <p className="mb-6 text-[16px] max-lg:text-[14px] leading-[28px] max-lg:leading-[24px] text-[#141414] last:mb-0" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </p>
    ),
    [BLOCKS.HEADING_1]: (node, children) => (
      <h1 className="mb-8 text-[32px] max-lg:text-[28px] max-md:text-[24px] leading-[40px] max-lg:leading-[36px] max-md:leading-[32px] font-[300] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </h1>
    ),
    [BLOCKS.HEADING_2]: (node, children) => (
      <h2 className="mb-6 text-[24px] max-lg:text-[20px] max-md:text-[18px] leading-[32px] max-lg:leading-[28px] max-md:leading-[26px] font-[300] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </h2>
    ),
    [BLOCKS.HEADING_3]: (node, children) => (
      <h3 className="mb-5 text-[24px] max-lg:text-[20px] max-md:text-[18px] leading-[32px] max-lg:leading-[28px] max-md:leading-[26px] font-[300] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </h3>
    ),
    [BLOCKS.HEADING_4]: (node, children) => (
      <h4 className="mb-4 text-[24px] max-lg:text-[20px] max-md:text-[18px] leading-[32px] max-lg:leading-[28px] max-md:leading-[26px] font-[300] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </h4>
    ),
    [BLOCKS.HEADING_5]: (node, children) => (
      <h5 className="mb-3 text-[24px] max-lg:text-[20px] max-md:text-[18px] leading-[32px] max-lg:leading-[28px] max-md:leading-[26px] font-[300] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </h5>
    ),
    [BLOCKS.HEADING_6]: (node, children) => (
      <h6 className="mb-3 text-[24px] max-lg:text-[20px] max-md:text-[18px] leading-[32px] max-lg:leading-[28px] max-md:leading-[26px] font-[300] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </h6>
    ),
    [BLOCKS.UL_LIST]: (node, children) => (
      <ul className="mb-6 ml-12 max-lg:ml-8 max-md:ml-6 space-y-3 list-disc">{children}</ul>
    ),
    [BLOCKS.OL_LIST]: (node, children) => (
      <ol className="mb-6 ml-12 max-lg:ml-8 max-md:ml-6 space-y-3 list-decimal">{children}</ol>
    ),
    [BLOCKS.LIST_ITEM]: (node, children) => (
      <li className="text-[16px] max-lg:text-[14px] leading-[28px] max-lg:leading-[24px] text-[#141414]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </li>
    ),
    [BLOCKS.QUOTE]: (node, children) => (
      <blockquote className="mb-6 pl-6 border-l-4 border-[#217598] italic text-[#666] text-[16px] leading-[28px]" style={{ fontFamily: "TestSohne, sans-serif" }}>
        {children}
      </blockquote>
    ),
    [BLOCKS.HR]: () => (
      <hr className="my-8 border-0 h-px bg-gradient-to-r from-[#5B93E4] to-transparent" />
    ),
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const { file, title } = node.data.target.fields
      const imageUrl = `https:${file.url}`
      const { width, height } = file.details.image
      
      return (
        <div className="my-8">
          <Image
            src={imageUrl}
            alt={title || 'Content image'}
            width={width}
            height={height}
            className="w-full h-auto rounded-lg"
            style={{ maxWidth: '100%', height: 'auto' }}
          />
          {title && (
            <p className="mt-2 text-sm text-[#666] text-center italic" style={{ fontFamily: "TestSohne, sans-serif" }}>
              {title}
            </p>
          )}
        </div>
      )
    },
    [INLINES.HYPERLINK]: (node, children) => (
      <Link
        href={node.data.uri}
        className="text-[#217598] underline hover:text-[#1a5a7a] transition-colors duration-200"
        target={node.data.uri.startsWith('http') ? '_blank' : undefined}
        rel={node.data.uri.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </Link>
    ),
  },
  renderMark: {
    'bold': (text) => <strong className="font-[600]">{text}</strong>,
    'italic': (text) => <em className="italic">{text}</em>,
    'underline': (text) => <span className="underline">{text}</span>,
    'code': (text) => (
      <code className="bg-[#f5f5f5] px-2 py-1 rounded text-[14px] font-mono text-[#141414]">
        {text}
      </code>
    ),
  },
}

export default function RichTextRenderer({ content }) {
  console.log("CONTENT", content)
  if (!content) return null
  
  return (
    <div className="prose prose-lg max-w-none">
      {documentToReactComponents(content, options)}
    </div>
  )
}