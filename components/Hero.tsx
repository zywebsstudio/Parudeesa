"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteData, openBookingModal } from "@/data/siteData";

export default function Hero() {
  const {
    topTitle,
    heading,
    subheading,
    description,
    desktopImage,
    mobileImage,
    alt,
    ratePill,
  } = siteData.hero;

  return (
    <section
      id="home"
      className="relative min-h-[100svh] h-screen w-full overflow-hidden bg-[#101c1b]"
    >
      {/* Background Banner Image (Desktop + Mobile Portrait) */}
      <div className="absolute inset-0 z-0">
        <div className="hidden md:block relative w-full h-full">
          <Image
            src={desktopImage}
            alt={alt}
            fill
            priority
            quality={90}
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        <div className="block md:hidden relative w-full h-full">
          <Image
            src={mobileImage}
            alt={alt}
            fill
            priority
            quality={90}
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        {/* Cinematic Gradient Overlays for Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/55 z-10" />
      </div>

      {/* Bottom-Centered Editorial Caption Composition */}
      <div className="banner-caption-for z-20 container mx-auto px-4 sm:px-8 lg:px-12 pb-20 lg:pb-12">
        <div
          data-aos="fade-up"
          data-aos-duration="900"
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          <p className="font-display text-xs sm:text-base uppercase tracking-[0.24em] text-[#eaf4e5] mb-1.5 sm:mb-2">
            {topTitle}
          </p>

          <h1 className="font-script text-6xl sm:text-8xl lg:text-[6.25rem] text-white leading-[0.95] drop-shadow-lg">
            {heading}
          </h1>

          <p className="font-display text-lg sm:text-2xl lg:text-3xl uppercase tracking-[0.18em] text-white/95 mt-1">
            {subheading}
          </p>

          {/* Ornamental Botanical Divider */}
          <div className="my-3.5 sm:my-4 flex items-center justify-center gap-3 w-56 sm:w-72">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/75" />
            <svg
              viewBox="0 0 28 16"
              className="w-6 h-4 text-[#eaf4e5] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            >
              <path d="M14 14C14 8 8 4 2 4C5 9 9 12 14 14Z" />
              <path d="M14 14C14 8 20 4 26 4C23 9 19 12 14 14Z" />
              <circle cx="14" cy="3" r="1.3" fill="currentColor" />
            </svg>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/75" />
          </div>

          <p className="text-xs sm:text-sm text-white/85 max-w-xl leading-relaxed font-light mb-5">
            {description}
          </p>

          {/* Quick Rate Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-md border border-white/25 px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-wider text-[#eaf4e5]">
            <span>{ratePill}</span>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="inline-flex items-center gap-2 rounded-full bg-[#1e3f40] hover:bg-[#245748] text-white border border-white/25 px-6 sm:px-8 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <span>Book Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="#rooms"
              className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 px-6 sm:px-8 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105"
            >
              <span>Explore Villas</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
