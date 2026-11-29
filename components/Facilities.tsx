"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData, openBookingModal } from "@/data/siteData";

interface FacilitiesProps {
  isStandalonePage?: boolean;
}

export default function Facilities({ isStandalonePage = false }: FacilitiesProps) {
  const { facilities, stayDetails } = siteData;

  return (
    <section id="facilities" className="relative bg-[#fefff2] pt-14 sm:pt-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-display text-sm sm:text-base uppercase tracking-[0.22em] text-[#245748]">
            {facilities.label}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide text-[#1e3f40] mt-1">
            {facilities.heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#524a3a] mt-2 leading-relaxed">
            {facilities.subheading}
          </p>
        </div>

        {/* 4 Portrait Facility Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {facilities.items.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-[#f7f4e9] shadow-md"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 48vw, 23vw"
              />

              {/* Cream Bottom Gradient Overlay + Underline Bar */}
              <div className="facility-name-bottom absolute inset-x-0 bottom-0 pt-16 pb-5 px-3 text-center">
                <h3 className="font-display text-sm sm:text-lg lg:text-xl uppercase tracking-wider text-[#245748] leading-snug">
                  {item.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-[#524a3a] mt-0.5 mb-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full-Width Bordered Bar */}
        <div
          data-aos="fade-up"
          className="mt-8 border-t border-b border-[#dbdcd3] py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center"
        >
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.18em] text-[#1e3f40]">
            Included With Every Stay: {stayDetails.inclusions.join(" • ")}
          </p>
          <div className="flex items-center gap-5 shrink-0">
            {!isStandalonePage && (
              <Link
                href="/facilities"
                className="inline-flex items-center gap-1 font-display text-sm uppercase tracking-[0.18em] text-[#245748] hover:text-[#1e3f40]"
              >
                <span>View All Facilities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="hvr-wobble-horizontal font-display text-sm uppercase tracking-[0.18em] text-[#1e3f40] border-b border-[#1e3f40] pb-0.5 hover:text-[#245748] cursor-pointer"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Poetic Hills & Mist Full-Width Banner */}
      <div className="relative mt-14 sm:mt-20 w-full min-h-[320px] sm:min-h-[420px] flex items-center justify-center overflow-hidden bg-[#101c1b]">
        <Image
          src={facilities.quoteBanner.bgImage}
          alt={facilities.quoteBanner.alt}
          fill
          className="object-cover object-center opacity-75"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#101c1b]/55 via-black/35 to-[#101c1b]/65" />

        <div
          data-aos="fade-up"
          className="relative z-10 container mx-auto px-4 sm:px-8 lg:px-12 text-center text-white py-12"
        >
          <p className="font-display text-base sm:text-2xl uppercase tracking-[0.2em] text-[#eaf4e5]">
            {facilities.quoteBanner.line1}
          </p>
          <p className="font-display text-4xl sm:text-6xl lg:text-8xl uppercase tracking-wider leading-none my-1">
            {facilities.quoteBanner.highlight1}
          </p>
          <p className="font-display text-base sm:text-2xl uppercase tracking-[0.2em] text-[#eaf4e5]">
            {facilities.quoteBanner.line2}
          </p>
          <p className="font-display text-4xl sm:text-6xl lg:text-8xl uppercase tracking-wider leading-none my-1">
            {facilities.quoteBanner.highlight2}
          </p>
          <p className="font-display text-base sm:text-2xl uppercase tracking-[0.2em] text-[#eaf4e5]">
            {facilities.quoteBanner.line3}
          </p>
        </div>
      </div>
    </section>
  );
}
