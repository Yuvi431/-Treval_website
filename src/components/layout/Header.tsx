"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { useDesign } from "@/context/DesignContext";

const NAVIGATION_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  {
    label: "Tour Packages",
    children: [
      { label: "Golden Triangle", href: "/golden-triangle" },
      { label: "Same Day Tour", href: "/same-tour" },
      { label: "Taj with Varanasi", href: "/taj-varanasi" },
      { label: "Taj with Khajuraho & Varanasi", href: "/taj-khajuraho-varanasi" },
      { label: "Customised Tour", href: "/custom-package" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const { designVersion, toggleDesignVersion } = useDesign();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [expandedDropdown, setExpandedDropdown] = React.useState<string | null>(null);
  const pathname = usePathname();
  const [currentLang, setCurrentLang] = React.useState("en");

  React.useEffect(() => {
    const getLanguage = () => {
      const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
      if (match && match[1]) {
        setCurrentLang(match[1]);
      } else {
        setCurrentLang("en");
      }
    };
    setTimeout(getLanguage, 1000);
  }, []);

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode);
    document.cookie = `googtrans=/en/${langCode}; path=/`; 
    const select = document.querySelector(".goog-te-combo") as HTMLSelectElement;
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedDropdown(null);
  }, [pathname]);

  // Determine if the current page has a dark header overlay (Home page & Destination details)
  const hasDarkHero = React.useMemo(() => {
    return (
      pathname === "/" ||
      pathname === "/golden-triangle" ||
      (pathname.startsWith("/destinations/") && pathname !== "/destinations")
    );
  }, [pathname]);

  const isTransparent = !scrolled && hasDarkHero && !isMobile;

  if (designVersion === "modern") {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-md border-b border-stone-200">
        {/* Top utility row */}
        <div className="bg-[#0A2240] text-white text-xs uppercase tracking-wider py-2 px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 font-bold text-accent">
              <PhoneCall size={12} />
              <span>+91 95095 99502</span>
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-white/80">sonusingh1985@gmail.com</span>
          </div>
          <div className="flex items-center space-x-4">
            {/* Design switcher */}
            <button
              onClick={toggleDesignVersion}
              className="bg-accent hover:bg-accent-hover text-white text-[11px] font-extrabold px-3 py-1 rounded-full cursor-pointer transition-colors"
            >
              Classic UI
            </button>
            {/* Language switcher */}
            <div className="flex items-center space-x-1 bg-white/10 rounded-full p-0.5 text-[11px] font-bold">
              <button
                onClick={() => handleLanguageChange("en")}
                className={cn(
                  "px-2.5 py-0.5 rounded-full cursor-pointer transition-all",
                  currentLang === "en" ? "bg-accent text-white" : "text-white/60 hover:text-white"
                )}
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageChange("ja")}
                className={cn(
                  "px-2.5 py-0.5 rounded-full cursor-pointer transition-all",
                  currentLang === "ja" ? "bg-accent text-white" : "text-white/60 hover:text-white"
                )}
              >
                JA
              </button>
            </div>
          </div>
        </div>

        {/* Main header row */}
        <div className="px-6 md:px-12 py-3 flex justify-between items-center max-w-[1600px] mx-auto w-full">
          {/* Logo */}
          <Link href="/" className="group flex items-center space-x-3 shrink-0">
            <div className="relative w-11 h-11 overflow-hidden rounded-full border border-accent bg-[#0A2240] flex-shrink-0">
              <Image
                src="/mti-logo.jpg"
                alt="Marudhar Tours India Logo"
                fill
                className="object-cover scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-modern-serif text-base font-extrabold tracking-widest text-[#0A2240] group-hover:text-accent transition-colors leading-none">
                MARUDHAR
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-accent font-semibold leading-none mt-1.5">
                Tours India
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {NAVIGATION_ITEMS.map((item) => {
              if (item.children) {
                const isAnyChildActive = item.children.some((child) => pathname === child.href);
                return (
                  <div key={item.label} className="relative group py-2">
                    <button
                      className={cn(
                        "text-[13px] xl:text-[14px] uppercase tracking-wider font-bold transition-colors flex items-center gap-1 cursor-pointer",
                        isAnyChildActive ? "text-accent" : "text-stone-700 hover:text-accent"
                      )}
                    >
                      <span>{item.label}</span>
                    </button>
                    <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-stone-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 flex flex-col py-2 rounded-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "px-4 py-2.5 text-[12px] xl:text-[13px] uppercase tracking-wider font-semibold text-stone-700 hover:bg-stone-50 hover:text-accent",
                            pathname === child.href && "text-accent bg-accent/5"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href || "#"}
                  className={cn(
                    "text-[13px] xl:text-[14px] uppercase tracking-wider font-bold transition-colors py-2",
                    isActive ? "text-accent" : "text-stone-700 hover:text-accent"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-accent focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-x-0 top-[104px] z-40 bg-white border-b border-stone-200 shadow-2xl lg:hidden flex flex-col px-6 py-6 space-y-4 max-h-[calc(100vh-104px)] overflow-y-auto">
            <div className="flex flex-col space-y-4">
              {NAVIGATION_ITEMS.map((item) => {
                if (item.children) {
                  const isOpen = expandedDropdown === item.label;
                  return (
                    <div key={item.label} className="space-y-2">
                      <button
                        onClick={() => setExpandedDropdown(isOpen ? null : item.label)}
                        className="w-full flex items-center justify-between text-xs uppercase tracking-wider font-bold text-stone-800 hover:text-accent py-1 text-left cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <span className="text-[9px]">{isOpen ? "▲" : "▼"}</span>
                      </button>
                      <div className={cn(
                        "overflow-hidden transition-all duration-300 ease-in-out",
                        isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
                      )}>
                        <div className="flex flex-col space-y-3 pl-3 border-l border-stone-200 pt-2 pb-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-xs uppercase tracking-wider font-semibold text-stone-600 hover:text-accent"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href || "#"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs uppercase tracking-wider font-bold text-stone-800 hover:text-accent"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>
    );
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isTransparent
          ? "bg-transparent py-4"
          : "bg-primary border-b border-accent/20 py-3 shadow-md"
      )}
    >
      <div className="w-full px-6 md:px-12 grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-center">
        {/* Logo */}
        <div className="flex justify-start">
          <Link href="/" className="group flex items-center space-x-3">
            <div className="relative w-12 h-12 overflow-hidden rounded-full border border-accent/20 bg-stone-900 flex-shrink-0">
              <Image
                src="/mti-logo.jpg"
                alt="Marudhar Tours India Logo"
                fill
                className="object-cover scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-base md:text-lg font-bold tracking-widest transition-colors leading-none text-white group-hover:text-accent">
                MARUDHAR
              </span>
              <span className="text-[11px] tracking-[0.3em] uppercase text-accent font-semibold leading-none mt-1">
                Tours India
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center space-x-6 xl:space-x-8 2xl:space-x-10">
          {NAVIGATION_ITEMS.map((item) => {
            if (item.children) {
              const isAnyChildActive = item.children.some((child) => pathname === child.href);
              return (
                <div key={item.label} className="relative group py-2">
                  <button
                    className={cn(
                      "text-sm uppercase tracking-widest transition-colors font-medium flex items-center gap-1 cursor-pointer",
                      isAnyChildActive ? "text-accent font-semibold" : "text-white/90 hover:text-accent"
                    )}
                  >
                    <span>{item.label}</span>
                  </button>
                  {/* Dropdown Menu */}
                  <div className="absolute top-full left-0 mt-1 w-64 bg-primary border border-accent/20 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 flex flex-col py-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "px-4 py-2.5 text-xs uppercase tracking-wider transition-colors hover:bg-accent/15 hover:text-accent font-medium text-white/95 text-left",
                          pathname === child.href && "text-accent bg-accent/10"
                        )}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href || "#"}
                className={cn(
                  "text-sm uppercase tracking-widest transition-colors relative py-2 font-medium",
                  isActive
                    ? "text-accent font-semibold"
                    : "text-white/90 hover:text-accent",
                  // Underline animation
                  "after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Language & Design Switcher */}
        <div className="hidden lg:flex justify-end items-center space-x-3">
          {/* Design Layout Toggler */}
          <button
            onClick={toggleDesignVersion}
            className="flex items-center space-x-1.5 bg-accent/15 border border-accent/30 rounded-full px-3 py-1.5 text-[9px] uppercase tracking-wider font-bold text-accent hover:bg-accent/25 transition-all duration-300 cursor-pointer shadow-sm"
            title="Switch Website Theme Design"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>{designVersion === "classic" ? "Modern UI" : "Classic UI"}</span>
          </button>

          <div className="flex items-center space-x-1 bg-stone-900/40 border border-accent/20 rounded-full p-1 text-[10px] uppercase tracking-widest font-semibold">
            <button
              onClick={() => handleLanguageChange("en")}
              className={cn(
                "px-3 py-1 rounded-full transition-all duration-300 cursor-pointer",
                currentLang === "en" ? "bg-accent text-white shadow-sm font-bold" : "text-white/60 hover:text-white"
              )}
            >
              EN
            </button>
            <button
              onClick={() => handleLanguageChange("ja")}
              className={cn(
                "px-3 py-1 rounded-full transition-all duration-300 cursor-pointer",
                currentLang === "ja" ? "bg-accent text-white shadow-sm font-bold" : "text-white/60 hover:text-white"
              )}
            >
              JA
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center justify-end space-x-3 lg:hidden">
          {/* Design Layout Toggler Mobile */}
          <button
            onClick={toggleDesignVersion}
            className="flex items-center space-x-1 bg-accent/15 border border-accent/30 rounded-full px-2.5 py-1 text-[8px] uppercase tracking-wider font-bold text-accent hover:bg-accent/25 transition-all duration-300 cursor-pointer scale-90"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>{designVersion === "classic" ? "Modern" : "Classic"}</span>
          </button>

          <div className="flex items-center space-x-1 bg-stone-900/45 border border-accent/25 rounded-full p-1 text-[9px] uppercase tracking-widest font-semibold scale-90">
            <button
              onClick={() => handleLanguageChange("en")}
              className={cn(
                "px-2.5 py-0.5 rounded-full transition-all duration-300 cursor-pointer",
                currentLang === "en" ? "bg-accent text-white font-bold" : "text-white/60 hover:text-white"
              )}
            >
              EN
            </button>
            <button
              onClick={() => handleLanguageChange("ja")}
              className={cn(
                "px-2.5 py-0.5 rounded-full transition-all duration-300 cursor-pointer",
                currentLang === "ja" ? "bg-accent text-white font-bold" : "text-white/60 hover:text-white"
              )}
            >
              JA
            </button>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 focus:outline-none transition-colors text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[72px] z-40 bg-primary/95 backdrop-blur-lg lg:hidden flex flex-col px-8 pt-6 pb-8 h-auto max-h-[calc(100vh-72px)] overflow-y-auto animate-fade-in border-b border-accent/20 shadow-xl">
          <div className="flex flex-col space-y-5">
            {NAVIGATION_ITEMS.map((item) => {
              if (item.children) {
                const isOpen = expandedDropdown === item.label;
                return (
                  <div key={item.label} className="space-y-2">
                    <button
                      onClick={() => setExpandedDropdown(isOpen ? null : item.label)}
                      className="w-full flex items-center justify-between text-base font-playfair font-semibold tracking-wider text-white/90 hover:text-accent py-1 text-left cursor-pointer"
                    >
                      <span>{item.label}</span>
                    </button>
                    <div className={cn(
                      "overflow-hidden transition-all duration-500 ease-in-out",
                      isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
                    )}>
                      <div className="flex flex-col space-y-3 pl-3 border-l border-accent/20 pt-2 pb-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-sm font-playfair font-semibold tracking-wider transition-colors text-white/90 hover:text-accent"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href || "#"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-playfair font-semibold tracking-wider transition-colors text-white/90 hover:text-accent"
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-6 border-t border-accent/20 pt-6 space-y-5">
            <div className="flex items-center space-x-3 text-sm text-white/80">
              <PhoneCall size={18} className="text-accent" />
              <span>+91-95095-99502</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
