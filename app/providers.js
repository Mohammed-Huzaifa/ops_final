"use client";

import { CountryProvider } from "../contexts/CountryContext";
import { Suspense, useState, useEffect } from "react";

export function Providers({ children }) {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-center gap-4">
        </div>
      }
    >
      <CountryProvider>
          {children}
      </CountryProvider>
    </Suspense>
  );
}