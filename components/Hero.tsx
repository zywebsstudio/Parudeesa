"use client";

import React from "react";
import Image from "next/image";
import { siteData } from "@/data/siteData";

export default function Hero() {
  const { subheading, desktopImage, mobileImage, alt } = siteData.hero;

  return (
    <section
      id="home"
      className="relative h-[91svh] min-h-[540px] max-h-[680px] md:h-screen md:min-h-[100svh] md:max-h-none w-full  rounded-b-xl lg:rounded-b-2xl overflow-hidden bg-[#101c1b]"
    >
      {/* Background Banner Image (Desktop + Mobile Portrait) */}
      <div className="absolute inset-0 z-0">
        <div className="hidden md:block relative w-full h-full ">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/40 z-10" />
      </div>

      {/* Bottom-Centered Editorial Caption Composition */}
      <div className="banner-caption-for z-20 container mx-auto px-4 sm:px-8 lg:px-12 pb-8 sm:pb-10 lg:pb-14">
        <div
          data-aos="fade-up"
          data-aos-duration="900"
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
         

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

          

        

        
        </div>
      </div>
    </section>
  );
}
