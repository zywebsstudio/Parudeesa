"use client";

import React from "react";
import Image from "next/image";

interface PageBannerProps {
  title: string;
  image: string;
  alt: string;
}

export default function PageBanner({
  title,
  image,
  alt,
}: PageBannerProps) {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Full-Bleed Clear Top Banner With Single Centered Heading */}
      <div className="relative h-[10vh] min-h-[250px] sm:h-[54vh] max-h-[500px] w-full bg-[#101c1b] flex items-center justify-center">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          quality={95}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Light Translucent Scrim (Preserves natural photo clarity & bright colors) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/25" />

        <div
          data-aos="fade-up"
          className="relative z-10 container mx-auto px-4 sm:px-8 lg:px-12 text-center text-white pt-14"
        >
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal uppercase tracking-[0.14em] leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}
