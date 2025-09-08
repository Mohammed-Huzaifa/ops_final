import { useState } from "react";
import { X, ArrowLeft } from "lucide-react";

export default function MobileMenu({ isOpen, setIsOpen }) {
  const [activeSubMenu, setActiveSubMenu] = useState(null);

  const closeMenu = () => {
    setIsOpen(false);
    setActiveSubMenu(null);
  };

  const openSubMenu = (menu) => setActiveSubMenu(menu);
  const goBack = () => setActiveSubMenu(null);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col p-8 bg-[#062A45] text-white transform transition-transform duration-300 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Top Bar */}
      <div className="flex justify-between items-start mb-8">
        <img
          src="/assets/images/logo-white.png"
          alt="OpsGuru Logo"
          className="h-[30px]"
        />
        <button onClick={closeMenu}>
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow relative">
        {/* Nav 1 */}
        <nav
          className={`absolute inset-0 flex flex-col gap-y-6 text-3xl transition-opacity duration-300 ${
            activeSubMenu ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <button
            onClick={() => openSubMenu("solutions")}
            className="flex justify-between items-center"
          >
            Solutions <span>→</span>
          </button>
          <button className="flex justify-between items-center">
            Industries <span>→</span>
          </button>
          <button className="flex justify-between items-center">
            Partners <span>→</span>
          </button>
          <button className="flex justify-between items-center">
            Insights <span>→</span>
          </button>
          <button className="flex justify-between items-center">
            Search <span>🔍</span>
          </button>
        </nav>

        {/* Nav 2 */}
        <div
          className={`absolute inset-0 flex flex-col gap-y-6 text-xl transition-opacity duration-300 ${
            activeSubMenu === "solutions"
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <button
            onClick={goBack}
            className="flex items-center gap-x-2 mb-4"
          >
            <ArrowLeft /> <span className="text-2xl">Solutions</span>
          </button>
          <ul className="flex flex-col gap-y-4">
            <li>✨ Data Modernization & GenAI</li>
            <li>⚡ Modernization for Cloud Migration</li>
            <li>🛡️ Cloud Native Development</li>
            <li>☁️ Managed Cloud Operations</li>
          </ul>
        </div>
      </div>

      <button className="mt-8 border border-white rounded-full py-3 px-6 self-start flex items-center gap-x-2">
        Contact Us →
      </button>
    </div>
  );
}
