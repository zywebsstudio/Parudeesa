"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteData, getWhatsAppUrl, openBookingModal } from "@/data/siteData";

export default function Footer() {
  const { brand, footer, stayDetails, location } = siteData;

  return (
    <footer
      id="contact"
      className="bg-[#fefff2] text-[#212121] border-t border-[#dbdcd3] overflow-hidden pb-16 lg:pb-0"
    >
      {/* Top Address & Contact Row */}
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Col 1: Logo & Short Tagline */}
          <div className="lg:col-span-3 hidden lg:flex flex-col items-center lg:items-start text-center lg:text-left">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-3"
              aria-label={brand.fullName}
            >
              <div className="h-14 w-14 rounded-xl bg-white border border-[#dbdcd3] p-1.5 flex items-center justify-center shadow-xs">
                <Image
                  src={brand.logo}
                  alt={brand.fullName}
                  width={48}
                  height={48}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="flex flex-col items-start text-left leading-none">
                <Image
                  src={brand.logoText}
                  alt={brand.name}
                  width={120}
                  height={50}
                  className="h-8 sm:h-9 w-auto object-contain logo-text-dark"
                />
                <p className="text-[9.5px] uppercase tracking-[0.18em] text-[#245748] mt-1">
                  Plantation Pool Villa
                </p>
              </div>
            </Link>
            <p className="text-xs text-[#524a3a] leading-relaxed max-w-xs">
              {footer.description}
            </p>
          </div>

          {/* Col 2: Address & Google Maps */}
          <div className="lg:col-span-3 hidden lg:flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-[#1e3f40] shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="text-xs sm:text-sm text-[#212121] leading-relaxed">
                <p className="font-semibold text-[#1e3f40]">
                  {location.address.line1}
                </p>
                <p>
                  {location.address.locality}, {location.address.district}
                </p>
                <p>
                  {location.address.state}, {location.address.country}
                </p>
                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-1.5 text-xs font-semibold text-[#245748] underline hover:text-[#1e3f40]"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Reservations Phone & Check-in/Check-out */}
          <div className="lg:col-span-3 space-y-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div>
              <p className="font-display text-sm uppercase tracking-wider text-[#1e3f40] mb-1">
                Reservations / Bookings
              </p>
              <a
                href={`tel:${brand.phone.number}`}
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#212121] hover:text-[#245748] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#1e3f40]" />
                <span>{brand.phone.display}</span>
              </a>
            </div>

            <div>
              <p className="font-display text-sm uppercase tracking-wider text-[#1e3f40] mb-0.5">
                Check-In / Check-Out
              </p>
              <p className="text-xs sm:text-sm text-[#524a3a]">
                {stayDetails.checkIn} / {stayDetails.checkOut} •{" "}
                {stayDetails.rateAmount} Night (CP)
              </p>
            </div>
          </div>

          {/* Col 4: Email & Social Icons (Instagram + WhatsApp) */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right justify-between gap-5">
            <a
              href={`mailto:${brand.email}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#212121] hover:text-[#245748] break-all"
            >
              <Mail className="h-4 w-4 text-[#1e3f40] shrink-0" />
              <span>{brand.email}</span>
            </a>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbdcd3] bg-white text-[#1e3f40] hover:bg-instagram-gradient hover:text-white hover:border-transparent transition-all duration-300 shadow-xs"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbdcd3] bg-white text-[#1e3f40] hover:bg-[#25D366] hover:text-white hover:border-transparent transition-all duration-300 shadow-xs"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Dark Teal Quick Links Bar */}
      <div className="hidden lg:flex w-full bg-[#1e3f40] text-white py-3.5 px-6 items-center justify-center flex-wrap gap-x-6 gap-y-2">
        <span className="text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
          QUICK LINKS -
        </span>
        {footer.quickLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-xs sm:text-sm uppercase tracking-wider text-white/90 hover:text-[#eaf4e5] transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => openBookingModal()}
          className="text-xs sm:text-sm uppercase tracking-wider text-[#eaf4e5] underline hover:text-white transition-colors cursor-pointer"
        >
          Book Now
        </button>
      </div>

      {/* Bottom White Copyright Strip */}
      <div className="w-full  border-t border-[#dbdcd3]/80">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12 pt-2 lg:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#1e3f40]">
          <p className="text-center sm:text-left hidden lg:flex">{footer.copyright}</p>
          <div className="flex items-center justify-center sm:justify-end gap-4">
            <p className="text-center sm:text-right">
              {footer.creditText}{" "}
              <a
                href={footer.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#245748] hover:underline"
              >
                {footer.creditName}
              </a>
            </p>
           
          </div>
        </div>
      </div>
    </footer>
  );
}
