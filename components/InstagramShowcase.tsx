"use client";

import React from "react";
import Image from "next/image";
import InstagramIcon from "@/components/InstagramIcon";
import { siteData } from "@/data/siteData";

export default function InstagramShowcase() {
  const { heading, handle, url, featuredImage, featuredAlt, feed } =
    siteData.instagram;

  return (
    <section
      id="insta"
      className="relative bg-[#fefff2] pt-10 sm:pt-14 pb-24 sm:pb-28 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8 lg:gap-12">
          {/* Left: Seamless 3x2 Square Instagram Album Grid */}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-aos="fade-right"
            aria-label={`View ${handle} Instagram gallery`}
            className="w-full lg:w-[47%] rounded-[10px] overflow-hidden grid grid-cols-3 gap-1.5"
          >
            {feed.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square overflow-hidden bg-[#101c1b]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 32vw, 16vw"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                  <InstagramIcon className="h-5 w-5" />
                </div>
              </div>
            ))}
          </a>

          {/* Right: Landscape Featured Explore More Card + Overlapping White Insta Card */}
          <div data-aos="fade-left" className="w-full lg:w-[49%] relative">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Explore more on ${handle} Instagram`}
              className="group relative block aspect-[5/4] w-full rounded-[10px] overflow-hidden bg-[#101c1b]"
            >
              <Image
                src={featuredImage}
                alt={featuredAlt}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
              <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/25" />

              {/* Single-Line Script Caption Overlay */}
              <div className="absolute inset-0 flex items-center justify-center px-4 text-center pointer-events-none">
                <h2 className="font-script text-5xl sm:text-7xl lg:text-[4rem] xl:text-[5rem] text-white whitespace-nowrap leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                  {heading}
                </h2>
              </div>
            </a>

            {/* Overlapping White Rounded-XL Instagram Card & Handle */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow ${handle} on Instagram`}
              className="group absolute left-1/2 -translate-x-1/2 top-full -mt-6 sm:-mt-7 flex flex-col items-center z-10"
            >
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-white shadow-[0_6px_20px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[9px] bg-instagram-gradient text-white">
                  <InstagramIcon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
                </div>
              </div>
              <span className="mt-2 text-xs sm:text-sm font-normal text-[#4b5553] group-hover:text-[#245748] transition-colors whitespace-nowrap">
                {handle}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
