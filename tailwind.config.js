/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './layouts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    // Image sizing classes for RichTextRenderer
    'w-full',
    'w-1/3',
    'w-1/2', 
    'w-2/3',
    'md:w-full',
    'md:w-1/3',
    'md:w-1/2',
    'md:w-2/3',
    'mx-auto',
  ],
  theme: {
    extend: {
      fontFamily: {
        soehne: ["TestSohne", "sans-serif"], // match your @font-face
        soehneMono: ["TestSohneMono", "monospace"],
        soehneSchmal: ["TestSohneSchmal", "sans-serif"],
      },      
      screens: {
        'sm': '640px',
        // => @media (min-width: 640px) { ... }

        'md': '768px',
        // => @media (min-width: 768px) { ... }

        'lg': '1024px',
        // => @media (min-width: 1024px) { ... }

        'xl': '1280px',
        // => @media (min-width: 1280px) { ... }
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      keyframes: {
        sheen: {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)', opacity: '0' },
          '100%': { transform: 'translateX(120%) skewX(-12deg)', opacity: '1' },
        },
        cornerSweep: {
          '0%': { transform: 'translate(8px,8px) scale(0.96)', opacity: '0' },
          '100%': { transform: 'translate(-6px,-6px) scale(1.02)', opacity: '1' },
        },
        cornerFill: {
          '0%': { 
            transform: 'translateX(100%) rotate(-45deg)', 
            opacity: '0' 
          },
          '100%': { 
            transform: 'translateX(0) rotate(-45deg)', 
            opacity: '1' 
          },
        },
        blobFloat: {
          '0%,100%': { transform: 'translateX(0) scale(1)' },
          '50%': { transform: 'translateX(6px) scale(1.04)' },
        },
      },
      animation: {
        sheen: 'sheen 900ms ease-out forwards',
        cornerSweep: 'cornerSweep 800ms ease-out forwards',
        cornerFill: 'cornerFill 1.2s ease-out alternate infinite',
        blobFloat: 'blobFloat 4.5s ease-in-out infinite',
      },
      transitionDuration: {
        '1200': '1200ms',
        '1500': '1500ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}