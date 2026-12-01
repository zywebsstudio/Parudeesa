"use client";

import React, { useState } from "react";
import Image from "next/image";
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
            ? "text-3xl sm:text-4xl leading-[1.08] mt-0.5"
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
        className={`flex items-center justify-start ${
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
      </div>
    </>
  );

  return (
    <section id="about" className="relative bg-[#fefff2] overflow-hidden">
      {/* 1A. MOBILE FLOW (< lg): Sketch 1 -> About Card -> Jeep Sketch 2 */}
      <div className="block lg:hidden relative w-full bg-[#fefff2] pt-0 -mt-2 lg:mt-0 pb-0 overflow-hidden">
        {/* 1. First Image: Cottage Sketch (abtleft1.png) */}
        <div
          data-aos="fade-up"
          className="relative w-full aspect-[1550/1014] bg-[#fefff2] overflow-hidden"
        >
          <Image
            src={about.sketchTopImage}
            alt={about.sketchTopAlt}
            fill
            className="object-cover object-center sketch-blend opacity-90"
            sizes="100vw"
          />
          <div className="pointer-events-none absolute inset-0 sketch-veil-top" />
        </div>

        {/* 2. About Text Card */}
        <div className="px-0 sm:px-6 -mt-4 relative z-10">
          <div
            data-aos="fade-up"
            className="w-full bg-[#fefff2]/95   rounded-lg px-5 py-7 sm:px-8 sm:py-8 text-left"
          >
            {renderEditorialCopy(true)}
          </div>
        </div>

        {/* 3. Jeep Sketch After Card (abtleft2.png) */}
        <div
          data-aos="fade-up"
          className="relative w-full aspect-[1691/1150] -mt-16 bg-[#fefff2] pointer-events-none overflow-hidden"
        >
          <Image
            src={about.sketchBottomImage}
            alt={about.sketchBottomAlt}
            fill
            className="object-contain object-center sketch-blend opacity-65"
            sizes="100vw"
          />
          <div className="pointer-events-none absolute inset-0 sketch-veil-bottom" />
        </div>
      </div>

      {/* 1B. DESKTOP MONTICLE-STYLE FULL-HEIGHT LEFT SKETCH + EDITORIAL TEXT CARD + FLUSH RIGHT PHOTO (lg+) */}
      <div className="hidden lg:block relative z-10 w-full">
        <div className="flex flex-row items-center justify-between gap-4 xl:gap-6">
          {/* Left Side: First Sketch Image Covering Full Left Height & Flowing to Bottom Wave (~41%) */}
          <div
            data-aos="fade-right"
            className="w-[41%] relative h-[560px] xl:h-[630px] bg-[#fefff2] overflow-hidden shrink-0"
          >
            <Image
              src={about.sketchTopImage}
              alt={about.sketchTopAlt}
              fill
              className="object-cover object-center sketch-blend opacity-85"
              sizes="42vw"
            />
            <div className="pointer-events-none absolute inset-0 sketch-veil-top" />
          </div>

          {/* Center Structured Ivory Editorial Card Overlapping Softly (~26%) */}
          <div
            data-aos="zoom-in"
            className="w-[27%] xl:w-[30%] -ml-10 xl:-ml-16 relative z-20 bg-[#fefff2]/95  rounded-md px-6 xl:px-8 py-7 xl:py-9 text-left"
          >
            {renderEditorialCopy(false)}
          </div>

          {/* Right Flush Villa Photo Block (~35%) */}
          <div data-aos="fade-left" className="w-[36%] shrink-0">
            <div className="relative h-[460px] xl:h-[580px] -mt-20 w-full overflow-hidden rounded-r-2xl">
              <Image
                src={about.rightImage}
                alt={about.rightAlt}
                fill
                className="object-cover object-center"
                sizes="36vw"
              />
              <div className="pointer-events-none absolute inset-0 sketch-veil-bottom" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. ORGANIC CURVED-TOP PHOTO + E XPLORE / NJOY / XPERIENCE + SAGE FILTER BAR + JEEP SKETCH BELOW */}
      <div className="relative w-full pt-0 lg:pt-0 pb-10 lg:pb-10">
        <div className="flex flex-col lg:flex-row items-start">
          {/* Left Flush-Left Photo with Top Cream Wave Cutout (~46%, desktop) */}
          <div
            data-aos="fade-right"
            className="hidden lg:block lg:w-[46%] relative lg:h-[600px] xl:h-[660px] overflow-hidden"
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

          {/* Right Content: Explore Header -> Filter Bar & Card -> Jeep Sketch Below (~54%) */}
          <div className="w-full lg:w-[54%] flex flex-col -mt-5 lg:mt-0 pt-0 lg:pt-6 relative">
            {/* Top Row: E XPLORE / NJOY / XPERIENCE + Description */}
            <div className="px-4 sm:px-8 lg:pl-10 lg:pr-12">
              <div
                data-aos="fade-up"
                className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 mb-8"
              >
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-display text-8xl sm:text-7xl xl:text-[5rem] font-bold text-[#1a5246] leading-[0.82]">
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

                <p className="text-[12px] max-w-xs sm:text-[13px] text-[#333333] leading-[1.68] sm:max-w-[54%] text-center sm:text-left">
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

              {/* Second Jeep Sketch Illustration Set Cleanly Below Filter Bar & Image (Desktop) */}
              <div
                data-aos="fade-up"
                className="hidden lg:block relative w-full max-w-[520px] xl:max-w-[680px] aspect-[1691/1030] mx-auto lg:ml-auto lg:mr-0 mt-4 lg:-mt-2 bg-[#fefff2] pointer-events-none overflow-hidden"
              >
                <Image
                  src={about.sketchBottomImage}
                  alt={about.sketchBottomAlt}
                  fill
                  className="object-contain object-center sketch-blend opacity-25"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="pointer-events-none absolute inset-0 sketch-veil-bottom" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
