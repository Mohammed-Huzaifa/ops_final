import Link from 'next/link'
import RegionSwitcher from './RegionSwitcher'
import { useRef } from 'react';

export default function Header({ locale }) {
  const headerRef = useRef(null);
  const logoWhiteRef = useRef(null);
  const logoColorRef = useRef(null);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-10 p-4 px-8 flex justify-between items-end h-[130px]"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0)",
        backdropFilter: "blur(0px)",
        WebkitBackdropFilter: "blur(0px)",
      }}
    >
      {/* Logo Container */}
      <div className="relative">
        <img
          ref={logoWhiteRef}
          src="/assets/images/logo-white.png"
          alt="OpsGuru Logo"
          className="h-[30px] w-[134px]"
        />
        <img
          ref={logoColorRef}
          src="/assets/images/logo-colour.png"
          alt="OpsGuru Logo"
          className="h-[30px] w-[134px] absolute top-0 left-0 opacity-0"
        />
      </div>

      {/* Hamburger Menu Container */}
      <div className="relative">
        <img
          ref={hamburgerWhiteRef}
          src="/assets/images/hamburger-white.png"
          alt="Menu"
          className="h-[16px] w-auto cursor-pointer"
        />
        <img
          ref={hamburgerBlackRef}
          src="/assets/images/hamburger-black.png"
          alt="Menu"
          className="h-[16px] w-auto cursor-pointer absolute top-0 left-0 opacity-0"
        />
      </div>
    </header>
  )
}