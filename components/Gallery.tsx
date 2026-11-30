"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Maximize2, ChevronDown, ArrowRight } from "lucide-react";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { siteData } from "@/data/siteData";

interface GalleryProps {
  showAll?: boolean;
}

export default function Gallery({ showAll = false }: GalleryProps) {
  const { label, heading, subheading, categories, items } = siteData.gallery;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const baseItems = showAll ? items : items.slice(0, 9);
  const filteredItems =
    selectedCategory === "All"
      ? baseItems
      : (showAll ? items : items.slice(0, 12)).filter(
          (item) => item.category === selectedCategory
        );

  useEffect(() => {
    Fancybox.bind('[data-fancybox="parudeesa-gallery"]', {
      Hash: false,
    });

    return () => {
      Fancybox.unbind('[data-fancybox="parudeesa-gallery"]');
      Fancybox.close();
    };
  }, [selectedCategory, showAll]);

  return (
    <section
      id="gallery"
      className="relative bg-[#fefff2] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Gallery Header */}
        <div
          data-aos="fade-up"
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <p className="font-display text-sm sm:text-base uppercase tracking-[0.22em] text-[#245748]">
            {label}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide text-[#1e3f40] mt-1">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#524a3a] mt-3 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Category Filter Tabs (Horizontal Scroll on Mobile, Wrapped on Desktop) */}
        <div
          data-aos="fade-up"
          className="no-scrollbar flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-2.5 sm:gap-4 overflow-x-auto md:overflow-visible pb-5 md:pb-0 -mx-4 px-4 sm:-mx-8 sm:px-8 md:mx-0 md:px-0 mb-6 sm:mb-12"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`relative shrink-0 whitespace-nowrap rounded-[10px] border px-4 sm:px-6 py-2.5 font-display text-sm sm:text-base uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#174033] text-[#fefff2] border-[#174033] shadow-md"
                    : "bg-[#fefff2] text-[#174033] border-[#c6c7bd] hover:border-[#174033]"
                }`}
              >
                <span>{cat}</span>
                {isActive && (
                  <ChevronDown className="w-4 h-4 text-[#174033] absolute -bottom-4 left-1/2 -translate-x-1/2" />
                )}
              </button>
            );
          })}
        </div>

        {/* 3-Column Photo Grid + Fancybox Lightbox */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredItems.map((item, idx) => (
            <a
              key={item.id}
              href={item.image}
              data-fancybox="parudeesa-gallery"
              data-caption={`${item.title} — ${item.category}`}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
              className="box-group block relative aspect-[4/3] bg-[#101c1b] shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
              />

              {/* Subtle Bottom Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 flex items-end justify-between gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#eaf4e5] block">
                    {item.category}
                  </span>
                  <h3 className="font-display text-base sm:text-lg text-white leading-tight mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Hover Lightbox Overlay */}
              <div className="box-overlay absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white p-4 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#174033] shadow-lg mb-2.5">
                  <Maximize2 className="h-5 w-5" />
                </span>
                <p className="font-display text-lg uppercase tracking-wider">
                  {item.title}
                </p>
                <span className="text-[11px] uppercase tracking-widest text-[#eaf4e5] mt-1">
                  {item.category}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Link to Full Gallery Page when on Home */}
        {!showAll && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1e3f40] hover:bg-[#245748] text-white px-7 py-3 text-xs font-display uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:scale-105"
            >
              <span>View Full Gallery ({items.length} Photos)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
