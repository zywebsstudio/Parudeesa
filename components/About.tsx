"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData, openBookingModal } from "@/data/siteData";

export default function About() {
  const { about } = siteData;
  const [activeTabId, setActiveTabId] = useState(about.explore.tabs[0].id);

  const selectedTab =
    about.explore.tabs.find((tab) => tab.id === activeTabId) ||
    about.explore.tabs[0];

  const renderEditorialCopy = (isMobile: boolean) => (
    <>
      <p
        className={`font-display uppercase tracking-[0.2em] text-[#1e3f40] ${
          isMobile ? "text-xs" : "text-sm"
        }`}
      >
        {about.badge}
      </p>

      <h2
        className={`font-display font-normal uppercase tracking-wide text-[#1e3f40] ${
          isMobile
            ? "text-[1.95rem] sm:text-4xl leading-[1.08] mt-0.5"
            : "text-4xl xl:text-[2.65rem] leading-[1.02] mt-1"
        }`}
      >
        {about.titleMain}{" "}
        <span
          className={`lowercase italic font-normal ${
            isMobile ? "text-sm sm:text-base" : "text-lg"
          }`}
        >
          {about.titleConnector}
        </span>{" "}
        <span className={isMobile ? "" : "block"}>{about.titleLocation}</span>
      </h2>

      <h3
        className={`font-display font-bold uppercase tracking-[0.06em] text-[#1e3f40] mb-2 ${
          isMobile ? "text-xs sm:text-sm mt-5" : "text-[13px] mt-6"
        }`}
      >
        {about.subtitle}
      </h3>

      <p
        className={`text-[#333333] ${
          isMobile
            ? "text-xs sm:text-[13px] leading-[1.72]"
            : "text-[13px] leading-[1.68]"
        }`}
      >
        {about.description}
      </p>

      <div
        className={`flex items-center justify-start gap-5 ${
          isMobile ? "mt-7" : "mt-6"
        }`}
      >
        <button
          type="button"
          onClick={() => openBookingModal()}
          className={`hvr-wobble-horizontal inline-block border-b border-[#524a3a] pb-0.5 font-display uppercase tracking-[0.18em] text-[#524a3a] hover:text-[#1e3f40] transition-colors cursor-pointer ${
            isMobile ? "text-xs" : "text-[13px]"
          }`}
        >
          {about.ctaLabel}
        </button>
        <Link
          href="/about"
          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#245748] hover:text-[#1e3f40] font-semibold transition-colors"
        >
          <span>Our Story</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </>
  );

  return (
    <section id="about" className="relative bg-[#fefff2] overflow-hidden">
      {/* 1A. MOBILE MONTICLE-STYLE LAYERED STORY CARD (< lg) */}
      <div className="block lg:hidden relative w-full bg-[#fefff2] pt-5 pb-6 overflow-hidden">
        {/* Background Pool Villa Photo Peeking Behind Right Side */}
        <div className="absolute top-3 right-0 bottom-3 w-[78%] overflow-hidden">
          <Image
            src={about.rightImage}
            alt={about.rightAlt}
            fill
            className="object-cover object-center"
            sizes="80vw"
          />
        </div>

        {/* Left-Aligned Cream Editorial Card (~93% width, leaving right edge peeking) */}
        <div
          data-aos="fade-up"
          className="relative z-10 w-[92%] sm:w-[90%] bg-[#fefff2] pr-5 pl-5 sm:px-8 pt-7 pb-10 shadow-lg overflow-hidden"
        >
          {/* Subtle Misty Sketch Art Blended Behind Lower Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-4 w-[112%] h-44 sm:h-52 z-0"
          >
            <Image
              src={about.sketchBottomImage}
              alt=""
              fill
              className="object-cover object-bottom sketch-blend opacity-40"
              sizes="100vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fefff2] via-[#fefff2]/50 to-transparent" />
          </div>

          <div className="relative z-10 text-left">
            {renderEditorialCopy(true)}
          </div>
        </div>
      </div>

      {/* 1B. DESKTOP MONTICLE-STYLE ASYMMETRIC SKETCH + STORY + FLUSH RIGHT PHOTO (lg+) */}
      <div className="hidden lg:block relative z-10 w-full pt-8 lg:pt-10">
        <div className="flex flex-row items-start justify-between gap-6">
          {/* Left Side: Stacked B&W Sketches Dissolving Seamlessly Into #fefff2 (~39%) */}
          <div className="w-[39%] relative flex flex-col">
            <div
              data-aos="fade-right"
              className="relative w-full aspect-[1550/1014] overflow-hidden"
            >
              <Image
                src={about.sketchTopImage}
                alt={about.sketchTopAlt}
                fill
                className="object-cover object-left sketch-blend"
                sizes="40vw"
              />
              <div className="pointer-events-none absolute inset-0 sketch-veil-top" />
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="120"
              className="relative w-[124%] aspect-[1691/930] -mt-20 z-10 pointer-events-none overflow-hidden"
            >
              <Image
                src={about.sketchBottomImage}
                alt={about.sketchBottomAlt}
                fill
                className="object-contain object-left sketch-blend"
                sizes="48vw"
              />
              <div className="pointer-events-none absolute inset-0 sketch-veil-bottom" />
            </div>
          </div>

          {/* Center Editorial Copy Column (~25%, Unboxed directly on #fefff2) */}
          <div
            data-aos="fade-up"
            className="w-[25%] px-2 pt-4 pb-6 text-left relative z-20"
          >
            {renderEditorialCopy(false)}
          </div>

          {/* Right Flush Villa Photo Block (~36%) */}
          <div data-aos="fade-left" className="w-[36%]">
            <div className="relative h-[460px] xl:h-[520px] w-full overflow-hidden">
              <Image
                src={about.rightImage}
                alt={about.rightAlt}
                fill
                className="object-cover object-center"
                sizes="36vw"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. ORGANIC CURVED-TOP PHOTO + E XPLORE / NJOY / XPERIENCE + SAGE FILTER BAR */}
      <div className="relative w-full pt-8 lg:pt-0 pb-16 lg:pb-24">
        <div className="flex flex-col lg:flex-row items-stretch">
          {/* Left Flush-Left Photo with Top Cream Wave Cutout (~46%) */}
          <div
            data-aos="fade-right"
            className="w-full lg:w-[46%] relative aspect-[4/5] lg:aspect-auto lg:min-h-[680px] xl:min-h-[740px] lg:-mt-20 xl:-mt-28 overflow-hidden"
          >
            <Image
              src={about.explore.leftImage}
              alt={about.explore.leftAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 46vw"
            />

            {/* Cream S-Wave Overlay Along Top Edge Matching Reference */}
            <svg
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-0 left-0 w-full h-24 xl:h-28 text-[#fefff2] pointer-events-none z-10"
            >
              <path
                fill="currentColor"
                d="M0,150 C260,185 450,25 760,15 C960,8 1090,60 1200,0 L1200,0 L0,0 Z"
              />
            </svg>
          </div>

          {/* Right Content + Overlapping Sage Filter Bar + Tab List + Wavy Bottom Card (~54%) */}
          <div className="w-full lg:w-[54%] flex flex-col justify-between pt-8 lg:pt-10 relative">
            {/* Top Row: E XPLORE / NJOY / XPERIENCE + Description */}
            <div className="px-4 sm:px-8 lg:pl-10 lg:pr-12">
              <div
                data-aos="fade-up"
                className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 mb-10"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-display text-6xl sm:text-7xl xl:text-[5rem] font-bold text-[#1a5246] leading-[0.82]">
                    {about.explore.monogram}
                  </span>
                  <div className="flex flex-col leading-[0.92] font-display text-xl sm:text-2xl tracking-wider uppercase">
                    <span className="text-[#1a5246]">
                      {about.explore.words[0]}
                    </span>
                    <span className="text-[#a4aea4]">
                      {about.explore.words[1]}
                    </span>
                    <span className="text-[#a4aea4]">
                      {about.explore.words[2]}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-[#333333] leading-[1.68] sm:max-w-[54%] text-center sm:text-left">
                  {about.explore.description}
                </p>
              </div>
            </div>

            {/* Filter Bar Column + Preview Image Card */}
            <div className="px-4 sm:px-8 lg:px-0 lg:pr-12 relative">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-0 items-start">
                {/* Left: Sage Bar + Vertical Unlined Tabs with Active Arrow (6 cols) */}
                <div className="md:col-span-6 relative">
                  {/* Overlapping Pale Sage Filter Header Bar */}
                  <div
                    data-aos="fade-left"
                    className="bg-[#eaf4e5] text-[#245748] py-3.5 px-6 lg:-ml-20 xl:-ml-28 relative z-20 flex items-center justify-center lg:justify-end lg:pr-12"
                  >
                    <span className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.26em] text-[#1e3f40]">
                      {about.explore.sectionBarTitle}
                    </span>
                  </div>

                  {/* Clean Unlined Tab List Matching Reference */}
                  <div
                    data-aos="fade-up"
                    className="mt-7 lg:pl-10 lg:pr-5 space-y-3.5"
                  >
                    {about.explore.tabs.map((tab) => {
                      const isActive = tab.id === activeTabId;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTabId(tab.id)}
                          className={`group flex items-center justify-between w-full py-1 text-left font-display text-sm sm:text-[15px] uppercase tracking-[0.06em] transition-colors duration-200 cursor-pointer ${
                            isActive
                              ? "text-[#1e3f40] font-semibold"
                              : "text-[#9aa69c] hover:text-[#245748]"
                          }`}
                        >
                          <span>{tab.name}</span>
                          <span
                            aria-hidden="true"
                            className={`inline-flex items-center transition-all duration-300 ${
                              isActive
                                ? "opacity-100 translate-x-0 text-[#245748]"
                                : "opacity-0 -translate-x-2 pointer-events-none"
                            }`}
                          >
                            <span className="w-5 h-[1px] bg-current" />
                            <span className="w-0 h-0 border-y-[3.5px] border-y-transparent border-l-[6px] border-l-current" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Clean Rectangular Image Card with Wavy Bottom Cutout (6 cols) */}
                <div data-aos="fade-left" className="md:col-span-6 relative z-10">
                  <div className="relative aspect-[4/4.35] w-full max-w-[290px] mx-auto md:mx-0 overflow-hidden bg-[#101c1b]">
                    <Image
                      src={selectedTab.image}
                      alt={selectedTab.alt}
                      fill
                      className="object-cover object-center transition-all duration-500"
                      sizes="(max-width: 768px) 100vw, 24vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    <div className="absolute bottom-7 left-4 right-4 text-center text-[#fefff2] z-10">
                      <p className="font-display text-xl sm:text-2xl uppercase tracking-wide whitespace-pre-line leading-tight drop-shadow-md">
                        {selectedTab.shortLabel}
                      </p>
                    </div>

                    {/* Signature Wavy Cream Bottom Mask */}
                    <svg
                      viewBox="0 0 400 28"
                      preserveAspectRatio="none"
                      className="absolute -bottom-px left-0 w-full h-5 sm:h-6 text-[#fefff2] pointer-events-none z-20"
                    >
                      <path
                        fill="currentColor"
                        d="M0,14 C100,28 200,0 300,14 C350,21 380,18 400,12 L400,28 L0,28 Z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Subtle Bottom-Right Ghosted Sketch Motif (Matches Reference Watermark) */}
              <div
                aria-hidden="true"
                className="hidden lg:block relative w-72 xl:w-80 aspect-[1691/930] ml-auto -mt-4 pointer-events-none opacity-25"
              >
                <Image
                  src={about.sketchBottomImage}
                  alt=""
                  fill
                  className="object-contain object-right-bottom sketch-blend"
                  sizes="320px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. COUPLE FRIENDLY EDITORIAL QUADRANT */}
      {/* <div className="container mx-auto px-4 sm:px-8 lg:px-12 pt-4 pb-20 lg:pb-24">
        <div className=" mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 items-center">
          <div data-aos="fade-right" className="w-full">
            <div className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl md:rounded-none md:rounded-tl-[300px] shadow-xl">
              <Image
                src={about.celebrate.leftImage}
                alt={about.celebrate.leftAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="w-full md:pl-12 lg:pl-14 py-4 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 text-[#245748] text-xs uppercase tracking-[0.22em] font-semibold mb-2">
              <span>{about.celebrate.subheading}</span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide text-[#1e3f40] leading-[1.08] whitespace-pre-line">
              {about.celebrate.heading}
            </h3>

            <p className="font-display text-base sm:text-xl uppercase tracking-wider text-[#245748] mt-6 leading-relaxed">
              {about.celebrate.tagline}
            </p>
          </div>

          <div
            data-aos="fade-right"
            className="w-full md:pr-12 lg:pr-14 py-4 md:py-10 text-center md:text-right order-4 md:order-3"
          >
            <p className="text-xs sm:text-sm text-[#212121]/85 leading-relaxed max-w-md mx-auto md:mr-0">
              {about.celebrate.description}
            </p>
            <div className="mt-5 flex justify-center md:justify-end">
              <button
                type="button"
                onClick={() => openBookingModal("Couple Sanctuary Pool Villa")}
                className="rounded-full bg-[#1e3f40] hover:bg-[#245748] text-white px-6 py-2.5 text-[11px] font-display uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                Reserve Couple Escape
              </button>
            </div>
          </div>

          <div data-aos="fade-left" className="w-full order-3 md:order-4">
            <div className="relative aspect-[4/3] md:aspect-[4/4] w-full overflow-hidden rounded-2xl md:rounded-none md:rounded-br-[300px] shadow-xl">
              <Image
                src={about.celebrate.rightImage}
                alt={about.celebrate.rightAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}
