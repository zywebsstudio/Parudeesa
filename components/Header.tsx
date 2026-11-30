"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData, openBookingModal } from "@/data/siteData";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  const { navigation, brand } = siteData;

  useEffect(() => {
    let ticking = false;
    lastScrollY.current = Math.max(0, window.scrollY);

    const updateHeaderState = () => {
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollY.current;
      const delta = currentY - prevY;

      setIsScrolled(currentY > 50);

      if (currentY <= 50) {
        setIsVisible(true);
        lastScrollY.current = currentY;
      } else if (Math.abs(delta) >= 4) {
        if (delta > 0 && currentY > 90) {
          setIsVisible(false);
        } else if (delta < 0) {
          setIsVisible(true);
        }
        lastScrollY.current = currentY;
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateHeaderState();
          ticking = false;
        });
        ticking = true;
      }
    };

    const initFrame = window.requestAnimationFrame(updateHeaderState);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "-translate-y-full opacity-0 pointer-events-none"
      } ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_6px_28px_rgba(30,63,64,0.09)] border-b border-[#dbdcd3]/70 py-2.5 sm:py-3"
          : "bg-gradient-to-b from-black/60 via-black/25 to-transparent py-3.5 sm:py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4">
          {/* LEFT: Seamless Floating Parudeesa Emblem + Wordmark Lockup */}
          <Link
            href="/"
            className="flex items-center gap-1.5 sm:gap-2.5 group shrink-0"
            aria-label={brand.fullName}
          >
            <div className="bg-white px-2.5 h-8 lg:h-9 flex items-center justify-center rounded-sm">
            <Image
              src={brand.logo}
              alt={brand.fullName}
              width={44}
              height={70}
              priority
              className={`h-5 sm:h-6 w-auto object-contain  transition-all duration-300 group-hover:scale-105 ${
                isScrolled ? "" : "logo-emblem-light"
              }`}
            />
            </div>

            <div className="flex flex-col items-start justify-center leading-none">
              <Image
                src={brand.logoText}
                alt={brand.name}
                width={130}
                height={45}
                priority
                className={`h-6 sm:h-7 w-16 lg:w-20 object-cover transition-all duration-300 ${
                  isScrolled ? "logo-text-dark" : "drop-shadow-sm"
                }`}
              />
              <span
                className={`text-[5px] sm:text-[7px] uppercase tracking-[0.24em] font-medium mt-0.5 transition-colors duration-300 ${
                  isScrolled ? "text-[#245748]" : "text-white/85 drop-shadow-xs"
                }`}
              >
                Plantation Pool Villa
              </span>
            </div>
          </Link>

          {/* CENTER: Desktop Navigation (Home, Rooms, Gallery, Facility, Contact Us) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-7 xl:gap-10"
          >
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-[12px] xl:text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:transition-all after:duration-300 ${
                    isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                  } ${
                    isScrolled
                      ? "text-[#1e3f40] hover:text-[#245748] after:bg-[#245748]"
                      : "text-white/95 hover:text-[#eaf4e5] drop-shadow-sm after:bg-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Book Now Button (opens Booking Popup Form) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openBookingModal()}
              className={`inline-flex items-center justify-center rounded-xl px-4 sm:px-6 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer shadow-md hover:scale-105 active:scale-95 ${
                isScrolled
                  ? "bg-[#1e3f40] text-white hover:bg-[#245748]"
                  : "bg-[#1e3f40] text-white border border-white/25 hover:bg-[#245748]"
              }`}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
