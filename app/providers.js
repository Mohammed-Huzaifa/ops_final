"use client";

import { CountryProvider } from "../contexts/CountryContext";
import { Suspense } from "react";

export function Providers({ children, country = 'us' }) {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-center gap-4">
        </div>
      }
    >
      <CountryProvider initialCountry={country}>
          {children}
      </CountryProvider>
    </Suspense>
  );
}