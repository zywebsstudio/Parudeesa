"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Play, ChevronLeft, ChevronRight, MapPin, Heart } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { siteData, openBookingModal } from "@/data/siteData";

export default function Testimonials() {
  const { label, heading, storyCards, items, hospitality } =
    siteData.testimonials;
  const { stayDetails, brand } = siteData;
  const swiperRef = useRef<{ slidePrev: () => void; slideNext: () => void } | null>(
    null
  );

  return (
    <section
      id="testimonials"
      className="relative bg-[#fefff2] pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-hidden border-t border-[#dbdcd3]/70"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* TOP ROW: Left Moments + Reviews & Right Dark Green Rating Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <p
                data-aos="fade-up"
                className="font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-[#245748] text-center lg:text-left"
              >
                {label}
              </p>
              <h2
                data-aos="fade-up"
                className="font-display text-2xl sm:text-3xl lg:text-[2rem] uppercase tracking-wide text-[#245748] leading-tight text-center lg:text-left mt-1 mb-6"
              >
                {heading}
              </h2>

              {/* 2 Story Preview Cards with Pulsing Ring */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {storyCards.map((card, idx) => (
                  <Link
                    key={card.id}
                    href="/gallery"
                    data-aos="fade-up"
                    data-aos-delay={idx * 100}
                    className={`group relative block aspect-[16/10] overflow-hidden bg-[#101c1b] shadow-lg ${
                      idx === 0
                        ? "rounded-tr-[18px] rounded-bl-[4px]"
                        : "rounded-bl-[18px] rounded-tr-[4px]"
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 32vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="rs-video absolute inset-0 flex items-center justify-center">
                      <span className="video-pulse-ring text-[#245748]">
                        <Play className="h-5 w-5 fill-[#245748] ml-0.5" />
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#eaf4e5]">
                        {card.tag}
                      </span>
                      <p className="font-display text-base sm:text-lg leading-snug">
                        {card.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Guest Written Testimonials Slider */}
            <div data-aos="fade-up" className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg sm:text-xl uppercase tracking-wider text-[#1e3f40]">
                  Guest Reviews
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slidePrev()}
                    aria-label="Previous review"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dbdcd3] bg-white text-[#1e3f40] hover:bg-[#1e3f40] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => swiperRef.current?.slideNext()}
                    aria-label="Next review"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dbdcd3] bg-white text-[#1e3f40] hover:bg-[#1e3f40] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <Swiper
                onBeforeInit={(swiper) => {
                  swiperRef.current = swiper;
                }}
                modules={[Autoplay]}
                loop={true}
                speed={700}
                autoplay={{
                  delay: 4200,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                spaceBetween={18}
                slidesPerView={1}
                breakpoints={{
                  640: { slidesPerView: 2, spaceBetween: 18 },
                }}
              >
                {items.map((rev) => (
                  <SwiperSlide key={rev.id} className="h-auto">
                    <div className="h-full rounded-2xl border border-[#dbdcd3] bg-white p-5 flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="flex items-center gap-1 text-amber-500 mb-2.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                          ))}
                        </div>
                        <h4 className="font-display text-base sm:text-lg text-[#1e3f40] leading-snug mb-2">
                          &ldquo;{rev.title}&rdquo;
                        </h4>
                        <p className="text-xs text-[#212121]/80 leading-relaxed mb-4">
                          {rev.review}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#dbdcd3]/60 flex items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#1e3f40]">
                            {rev.name}
                          </p>
                          <p className="text-[10.5px] text-[#524a3a]">
                            {rev.city}
                          </p>
                        </div>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-[#245748] bg-[#eaf4e5] px-2.5 py-1 rounded-full">
                          {rev.villa}
                        </span>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Right Column (4 cols): Dark Forest Gradient Box */}
          <div className="lg:col-span-4 flex flex-col">
            <h3
              data-aos="fade-up"
              className="font-display text-xl sm:text-2xl uppercase tracking-wider text-[#245748] text-center mb-4"
            >
              Read Reviews
            </h3>

            <div
              data-aos="fade-left"
              className="flex-1 bg-forest-gradient rounded-[20px] p-7 text-white flex flex-col justify-between shadow-2xl"
            >
              {/* Top: Google Maps Rating Block */}
              <div className="text-center py-4">
                <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-[#eaf4e5]/85 mb-2">
                  Verified Location
                </span>
                <div className="flex items-center justify-center gap-1 text-amber-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="font-display text-3xl uppercase tracking-wide">
                  Parudeesa
                </p>
                <p className="text-xs text-white/80 mt-1">
                  Vaduvanchal, Wayanad, Kerala
                </p>

                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white text-[#1e3f40] hover:bg-[#eaf4e5] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors shadow-md"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>View on Google Maps</span>
                </a>
              </div>

              <div className="my-2 border-t border-dashed border-white/25" />

              {/* Bottom: Couple Friendly & Rate Highlight */}
              <div className="text-center py-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#eaf4e5] mb-3">
                  <Heart className="h-3 w-3 fill-[#eaf4e5]" />
                  <span>{stayDetails.propertyBadge}</span>
                </div>
                <p className="font-display text-3xl font-semibold">
                  {stayDetails.rateAmount}{" "}
                  <span className="text-sm font-normal text-white/80">
                    / Night
                  </span>
                </p>
                <p className="text-xs text-white/80 mt-1">
                  {stayDetails.rateBasis}
                </p>

                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="mt-4 inline-flex items-center justify-center rounded-full border border-white/35 hover:bg-white hover:text-[#1e3f40] px-5 py-2 text-[11px] font-display uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Hospitality & Circular Check-In/Check-Out Info Box */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Dining / Suite Photo + Overlapping Copy + Circular Info Box */}
          <div
            data-aos="fade-right"
            className="lg:col-span-8 flex flex-col sm:flex-row items-center relative"
          >
            <div className="w-full sm:w-[64%] relative aspect-[4/5] sm:aspect-[4/4] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={hospitality.image}
                alt={hospitality.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>

            <div className="w-full sm:w-[46%] sm:-ml-12 mt-6 sm:mt-0 relative z-10 flex flex-col items-center sm:items-end">
              <div className="rounded-2xl bg-[#fefff2]/95 border border-[#dbdcd3] p-5 shadow-md mb-5 text-center sm:text-left">
                <p className="text-xs sm:text-sm text-[#212121]/85 leading-relaxed">
                  {hospitality.photoCaption}
                </p>
              </div>

              {/* Circular White Info Box */}
              <div className="w-[235px] h-[235px] sm:w-[260px] sm:h-[260px] rounded-full bg-white shadow-[0_6px_24px_rgba(30,63,64,0.16)] border border-[#dbdcd3]/70 flex flex-col items-center justify-center text-center p-6">
                <p className="font-display text-lg sm:text-xl uppercase tracking-wider text-[#1e3f40]">
                  CHECK-IN
                </p>
                <p className="text-base sm:text-lg font-medium text-[#245748] mt-0.5">
                  {stayDetails.checkIn}
                </p>

                <span className="w-[1px] h-4 bg-[#1e3f40] my-2.5" />

                <p className="font-display text-lg sm:text-xl uppercase tracking-wider text-[#1e3f40]">
                  CHECK-OUT
                </p>
                <p className="text-base sm:text-lg font-medium text-[#245748] mt-0.5">
                  {stayDetails.checkOut}
                </p>
              </div>
            </div>
          </div>

          {/* Right Hospitality Story */}
          <div
            data-aos="fade-left"
            className="lg:col-span-4 text-center lg:text-left hidden lg:block"
          >
            <p className="font-display text-sm uppercase tracking-[0.2em] text-[#1e3f40]">
              {hospitality.badge}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-[#1e3f40] mt-1 mb-4">
              {hospitality.heading}
            </h3>
            <p className="text-xs sm:text-sm text-[#212121]/85 leading-relaxed">
              {hospitality.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
