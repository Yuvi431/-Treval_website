export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF9F6] px-6 text-center">
      {/* Decorative backdrop patterns */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#0B1F3B_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="relative flex flex-col items-center max-w-sm">
        {/* Animated outer ring */}
        <div className="relative w-20 h-20 mb-8">
          <div className="absolute inset-0 rounded-full border-2 border-stone-200" />
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#C59B27] animate-spin" style={{ animationDuration: '1.2s' }} />
          
          {/* Inner luxury design (e.g. Compass pointer) */}
          <div className="absolute inset-4 rounded-full bg-[#0B1F3B] flex items-center justify-center shadow-inner">
            <svg 
              className="w-6 h-6 text-[#C59B27] animate-pulse" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" 
              />
            </svg>
          </div>
        </div>

        {/* Elegant typography */}
        <h2 className="font-playfair text-2xl font-bold tracking-widest text-[#0B1F3B] mb-2 uppercase">
          Marudhar Tours
        </h2>
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#C59B27] font-semibold mb-4 block">
          India
        </span>
        
        {/* Animated text indicator */}
        <p className="text-xs text-[#0B1F3B]/70 font-medium tracking-wide animate-pulse">
          Preparing your luxury travel experience...
        </p>
      </div>
    </div>
  );
}
