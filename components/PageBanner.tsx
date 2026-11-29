"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
  image: string;
  alt: string;
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumb,
  image,
  alt,
}: PageBannerProps) {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Top Banner Image with Centered Title */}
      <div className="relative h-[44vh] min-h-[300px] sm:h-[52vh] max-h-[480px] w-full bg-[#101c1b] flex items-center justify-center">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />

        <div
          data-aos="fade-up"
          className="relative z-10 container mx-auto px-4 sm:px-8 lg:px-12 text-center text-white pt-14"
        >
          <p className="font-display text-xs sm:text-sm uppercase tracking-[0.26em] text-[#eaf4e5] mb-2">
            Parudeesa Plantation Pool Villa
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-wider leading-tight">
            {title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-xl mx-auto font-light">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Breadcrumb Strip */}
      <div className="bg-[#fefff2] border-b border-[#dbdcd3]">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12 py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.14em]"
          >
            <Link
              href="/"
              className="text-[#524a3a] hover:text-[#1e3f40] transition-colors font-medium"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#245748]" />
            <span className="text-[#1e3f40] font-semibold">{breadcrumb}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}
