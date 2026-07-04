"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";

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
                      "text-sm uppercase tracking-widest transition-colors font-medium flex items-center cursor-pointer",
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

        {/* Desktop Language Switcher */}
        <div className="hidden lg:flex justify-end items-center">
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
        <div className="flex items-center justify-end space-x-4 lg:hidden">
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
