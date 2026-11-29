"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Clock, ShieldCheck, Heart, ArrowRight } from "lucide-react";
import { siteData, openBookingModal } from "@/data/siteData";

interface RoomsProps {
  isStandalonePage?: boolean;
}

export default function Rooms({ isStandalonePage = false }: RoomsProps) {
  const { rooms, stayDetails, about } = siteData;

  return (
    <section
      id="rooms"
      className="relative bg-[#fefff2] py-16 sm:py-20 lg:py-24 overflow-hidden border-t border-[#dbdcd3]/70"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <p className="font-display text-base sm:text-xl uppercase tracking-[0.2em] text-[#245748]">
            {rooms.label}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide text-[#1e3f40] mt-1 mb-4">
            {rooms.heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#212121]/85 leading-relaxed">
            {rooms.description}
          </p>
        </div>

        {/* 2 Showcase Villa Cards */}
       

        {/* Asymmetric Spotlight Strip with Circular Dashed Badge */}
        <div
          data-aos="fade-up"
          className="relative flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-6 lg:gap-3 my-8 lg:my-14"
        >
          {/* Left Wide Bedroom-to-Pool Image */}
          <div className="w-full lg:w-[63.5%] relative aspect-[16/10] rounded-[12px] overflow-hidden shadow-xl">
            <Image
              src={rooms.spotlight.leftImage}
              alt={rooms.spotlight.leftAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>

          {/* Center Circular Dashed Badge */}
          <div className="lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:right-[35.5%] lg:-mr-[122px] z-20 flex items-center justify-center w-[220px] h-[220px] sm:w-[244px] sm:h-[244px] rounded-full bg-[#fefff2] shadow-2xl shrink-0">
            <div className="w-[206px] h-[206px] sm:w-[230px] sm:h-[230px] rounded-full border border-dashed border-[#1e3f40] flex flex-col items-center justify-center text-center px-4">
              <span className="font-display text-xs sm:text-sm uppercase tracking-[0.15em] text-[#1e3f40]">
                {rooms.spotlight.circleTop}
              </span>
              <span className="font-display text-4xl sm:text-5xl font-semibold text-[#1e3f40] my-2">
                {rooms.spotlight.circleMain}
              </span>
              <span className="font-display text-xs sm:text-sm uppercase tracking-[0.14em] text-[#245748] whitespace-pre-line leading-snug">
                {rooms.spotlight.circleBottom}
              </span>
            </div>
          </div>

          {/* Right Portrait Poolside Lounge Image */}
          <div className="w-full lg:w-[35.5%] relative aspect-[4/5] lg:aspect-auto lg:h-auto rounded-[12px] overflow-hidden shadow-xl">
            <Image
              src={rooms.spotlight.rightImage}
              alt={rooms.spotlight.rightAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
          </div>
        </div>

        {/* Parudeesa Tariff, Timings & Booking Policies Summary */}
        <div
          data-aos="fade-up"
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          <div className="rounded-2xl border border-dashed border-[#245748]/40 bg-white p-5">
            <div className="flex items-center gap-2 text-[#245748] font-display text-base uppercase tracking-wider mb-2">
              <Clock className="h-4 w-4" />
              <span>Check-In &amp; Out</span>
            </div>
            <p className="text-xs sm:text-sm text-[#212121]">
              <strong>Check-in:</strong> {stayDetails.checkIn}
            </p>
            <p className="text-xs sm:text-sm text-[#212121] mt-1">
              <strong>Check-out:</strong> {stayDetails.checkOut}
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-[#245748]/40 bg-white p-5">
            <div className="flex items-center gap-2 text-[#245748] font-display text-base uppercase tracking-wider mb-2">
              <Heart className="h-4 w-4" />
              <span>CP Inclusions</span>
            </div>
            <p className="text-xs text-[#212121]/85 leading-relaxed">
              {stayDetails.inclusions.join(" • ")}
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-[#245748]/40 bg-white p-5">
            <div className="flex items-center gap-2 text-[#245748] font-display text-base uppercase tracking-wider mb-2">
              <ShieldCheck className="h-4 w-4" />
              <span>Booking Policy</span>
            </div>
            <p className="text-xs text-[#212121]/85 leading-relaxed">
              {stayDetails.bookingPolicy.join(" ")}
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-[#245748]/40 bg-white p-5">
            <div className="flex items-center gap-2 text-[#245748] font-display text-base uppercase tracking-wider mb-2">
              <ShieldCheck className="h-4 w-4" />
              <span>Cancellation Policy</span>
            </div>
            <p className="text-xs text-[#212121]/85 leading-relaxed">
              {stayDetails.cancellationPolicy}
            </p>
          </div>
        </div>

        {!isStandalonePage && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 rounded-full border border-[#1e3f40] text-[#1e3f40] hover:bg-[#1e3f40] hover:text-white px-6 py-2.5 text-xs font-display uppercase tracking-[0.2em] transition-colors"
            >
              <span>Explore Rooms &amp; Policies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>


      <div className="container max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 pt-20 pb-20 lg:pb-24">
        <div className=" mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 items-center">
          {/* Quadrant 1: Top-Left Arched Couple Bedroom Photo */}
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

          {/* Quadrant 2: Top-Right Title & Tagline */}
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

          {/* Quadrant 3: Bottom-Left Narrative Copy */}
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

          {/* Quadrant 4: Bottom-Right Arched Private Infinity Pool Photo */}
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
      </div>


<div className="container mx-auto px-4 sm:px-8 lg:px-12">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16 lg:mb-20">
          {rooms.items.map((room, index) => (
            <div
              key={room.id}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="group flex flex-col"
            >
              {/* Villa Photo */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg bg-[#101c1b]">
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                {/* Top Badge */}
                <span className="absolute top-4 left-4 rounded-full bg-[#fefff2]/95 px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] shadow-sm">
                  {room.poolHighlight}
                </span>

                {/* Bottom Tariff Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-semibold leading-none">
                      {room.rate}
                    </p>
                    <p className="text-[11px] text-white/90 mt-1">
                      {room.rateNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Title & Pill Action Row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wider text-[#1e3f40]">
                    {room.name}
                  </h3>
                  <p className="text-xs text-[#524a3a] mt-0.5">
                    {room.subTitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openBookingModal(room.name)}
                  className="rounded-full bg-[#1e3f40] hover:bg-[#245748] text-white px-5 py-2 font-display text-sm uppercase tracking-wider transition-all duration-300 hover:scale-105 cursor-pointer shadow-sm"
                >
                  Book Villa
                </button>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#212121]/80 leading-relaxed">
                {room.description}
              </p>

              {/* Feature Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {room.features.map((feat) => (
                  <span
                    key={feat}
                    className="inline-flex items-center gap-1 rounded-full border border-[#dbdcd3] bg-white px-3 py-1 text-[11px] font-medium text-[#1e3f40]"
                  >
                    <Check className="h-3 w-3 text-[#245748]" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        </div>
    </section>
  );
}
