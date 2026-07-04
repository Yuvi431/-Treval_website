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
  const [designVersion, setDesignVersionState] = React.useState<DesignVersion>("modern");

  React.useEffect(() => {
    const saved = localStorage.getItem("mti_design_version") as DesignVersion;
    if (saved && (saved === "classic" || saved === "modern")) {
      setDesignVersionState(saved);
    }
  }, []);

  const setDesignVersion = (version: DesignVersion) => {
    setDesignVersionState(version);
    localStorage.setItem("mti_design_version", version);
  };

  const toggleDesignVersion = () => {
    const next = designVersion === "classic" ? "modern" : "classic";
    setDesignVersion(next);
  };

  return (
    <DesignContext.Provider value={{ designVersion, toggleDesignVersion, setDesignVersion }}>
      <div className={designVersion === "modern" ? "theme-modern font-modern min-h-screen flex flex-col" : "min-h-screen flex flex-col"}>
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
