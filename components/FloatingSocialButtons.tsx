"use client";

import React from "react";
import InstagramIcon from "@/components/InstagramIcon";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteData, getWhatsAppUrl } from "@/data/siteData";

export default function FloatingSocialButtons() {
  return (
    <div className="fixed bottom-20 lg:bottom-7 right-3.5 sm:right-5 z-30 flex flex-col items-center gap-2">
      {/* Instagram Floating Button */}
      <a
        href={siteData.brand.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Parudeesa on Instagram"
        className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-instagram-gradient text-white shadow-lg transition-transform duration-300 hover:scale-105"
      >
        <InstagramIcon className="h-4 w-4 sm:h-5 sm:w-5" />
        <span className="hidden sm:block absolute right-12 scale-0 rounded-lg bg-[#1e3f40] px-2.5 py-1 text-[11px] font-medium text-white shadow-md transition-transform duration-200 group-hover:scale-100 whitespace-nowrap pointer-events-none">
          Instagram
        </span>
      </a>

      {/* WhatsApp Floating Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-105"
      >
        <span className="absolute inset-0 rounded-xl bg-[#25D366] animate-ping opacity-25 pointer-events-none" />
        <WhatsAppIcon className="relative z-10 h-4 w-4 sm:h-5 sm:w-5" />
        <span className="hidden sm:block absolute right-12 scale-0 rounded-lg bg-[#1e3f40] px-2.5 py-1 text-[11px] font-medium text-white shadow-md transition-transform duration-200 group-hover:scale-100 whitespace-nowrap pointer-events-none">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
