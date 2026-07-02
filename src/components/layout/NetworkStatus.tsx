"use client";

import { useEffect, useState } from "react";

export function NetworkStatus() {
  const [isOffline, setIsOffline] = useState(false);
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    // Set initial status
    if (typeof window !== "undefined") {
      setIsOffline(!window.navigator.onLine);
    }

    const handleOnline = () => {
      setIsOffline(false);
      setShowRestored(true);
      const timer = setTimeout(() => {
        setShowRestored(false);
      }, 4000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOffline(true);
      setShowRestored(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOffline && !showRestored) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] w-[calc(100%-2rem)] max-w-md animate-in fade-in slide-in-from-top-4 duration-300">
      {isOffline && (
        <div className="flex items-center gap-3 bg-stone-900 border-l-4 border-[#C59B27] px-4 py-3.5 shadow-2xl rounded-lg">
          <div className="flex-shrink-0 text-[#C59B27]">
            <svg
              className="w-5 h-5 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div className="flex-grow">
            <h3 className="text-xs font-bold text-stone-100 uppercase tracking-wider">
              Connection Lost
            </h3>
            <p className="text-[11px] text-stone-400 font-light mt-0.5 leading-normal">
              You are currently offline. Pages and forms may not load correctly.
            </p>
          </div>
        </div>
      )}

      {showRestored && (
        <div className="flex items-center gap-3 bg-emerald-950 border-l-4 border-emerald-500 px-4 py-3.5 shadow-2xl rounded-lg animate-out fade-out slide-out-to-top-4 fill-mode-forwards delay-3000 duration-300">
          <div className="flex-shrink-0 text-emerald-400">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="flex-grow">
            <h3 className="text-xs font-bold text-emerald-100 uppercase tracking-wider">
              Connection Restored
            </h3>
            <p className="text-[11px] text-emerald-300 font-light mt-0.5 leading-normal">
              Your internet connection has been successfully re-established.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
