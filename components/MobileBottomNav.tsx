"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, BedDouble, Images, PhoneCall } from "lucide-react";
import { siteData } from "@/data/siteData";

const iconMap = {
  home: Home,
  about: Info,
  rooms: BedDouble,
  gallery: Images,
  contact: PhoneCall,
};

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#fefff2]/95 backdrop-blur-md border-t border-[#dbdcd3] shadow-[0_-6px_24px_rgba(30,63,64,0.1)]"
    >
      <div className="grid grid-cols-5 items-center px-1.5 py-2">
        {siteData.mobileBottomNav.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 py-0.5 transition-transform active:scale-95"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full shadow-[0_4px_14px_rgba(30,63,64,0.14)] transition-all duration-200 ${
                  isActive
                    ? "bg-[#1e3f40] text-white scale-105"
                    : "bg-white text-[#1e3f40] border border-[#dbdcd3]/80"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <span
                className={`text-[9.5px] font-medium tracking-tight leading-none whitespace-nowrap ${
                  isActive ? "text-[#1e3f40] font-semibold" : "text-[#524a3a]"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
