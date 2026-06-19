import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeMode = "light" | "dark" | "auto";

export interface BrandingSettings {
  systemName: string;
  sidebarLogo: string | null;
  collapsedIcon: string | null;
  primaryColor: string;
  sidebarColor: string;
  activeMenuColor: string;
  themeMode: ThemeMode;
}

const defaultBranding: BrandingSettings = {
  systemName: "CraneSys SaaS",
  sidebarLogo: null,
  collapsedIcon: null,
  primaryColor: "#3b82f6", // blue-500
  sidebarColor: "#0f172a", // slate-900
  activeMenuColor: "#1e293b", // slate-800
  themeMode: "light",
};

interface BrandingContextType {
  settings: BrandingSettings;
  updateSettings: (newSettings: Partial<BrandingSettings>) => void;
  resetSettings: () => void;
}

const BrandingContext = createContext<BrandingContextType | undefined>(undefined);

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<BrandingSettings>(() => {
    const saved = localStorage.getItem("@cranesys:branding");
    return saved ? JSON.parse(saved) : defaultBranding;
  });

  useEffect(() => {
    localStorage.setItem("@cranesys:branding", JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<BrandingSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const resetSettings = () => {
    setSettings(defaultBranding);
  };

  return (
    <BrandingContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </BrandingContext.Provider>
  );
}

export function useBranding() {
  const context = useContext(BrandingContext);
  if (context === undefined) {
    throw new Error("useBranding must be used within a BrandingProvider");
  }
  return context;
}
