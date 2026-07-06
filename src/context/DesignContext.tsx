"use client";

import * as React from "react";

type DesignVersion = "classic" | "modern";

interface DesignContextType {
  designVersion: DesignVersion;
  toggleDesignVersion: () => void;
  setDesignVersion: (version: DesignVersion) => void;
}

const DesignContext = React.createContext<DesignContextType | undefined>(undefined);

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const designVersion: DesignVersion = "modern";

  const setDesignVersion = (version: DesignVersion) => {
    // No-op since Classic UI is removed
  };

  const toggleDesignVersion = () => {
    // No-op since Classic UI is removed
  };

  return (
    <DesignContext.Provider value={{ designVersion, toggleDesignVersion, setDesignVersion }}>
      <div className="theme-modern font-modern min-h-screen flex flex-col">
        {children}
      </div>
    </DesignContext.Provider>
  );
}

export function useDesign() {
  const context = React.useContext(DesignContext);
  if (context === undefined) {
    throw new Error("useDesign must be used within a DesignProvider");
  }
  return context;
}
