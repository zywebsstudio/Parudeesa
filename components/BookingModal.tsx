"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  CheckCircle2,
  Clock,
  Heart,
  ArrowRight,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { siteData, getWhatsAppUrl } from "@/data/siteData";

const emptySubscribe = () => () => {};

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults (One Couple)");
  const [villa, setVilla] = useState("Plantation Private Pool Villa");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ roomName?: string }>;
      if (customEvent.detail?.roomName) {
        setVilla(customEvent.detail.roomName);
      }
      setIsOpen(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("open-booking-modal", handleOpen);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("open-booking-modal", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const safeName = fullName.trim().slice(0, 80);
    const safePhone = phone.trim().slice(0, 20);
    const safeNotes = notes.trim().slice(0, 500);

    if (!safeName || !safePhone) return;

    const messageLines = [
      "Hello Parudeesa Team! I would like to book a stay:",
      "",
      `Name: ${safeName}`,
      `Phone: ${safePhone}`,
      `Preferred Villa: ${villa}`,
      `Guests: ${guests}`,
      `Check-In: ${checkIn || "Flexible"} (2:00 PM)`,
      `Check-Out: ${checkOut || "Flexible"} (11:00 AM)`,
      safeNotes ? `Special Requests: ${safeNotes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    if (typeof window !== "undefined") {
      window.open(getWhatsAppUrl(messageLines), "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setFullName("");
      setPhone("");
      setCheckIn("");
      setCheckOut("");
      setNotes("");
    }, 2400);
  };

  if (!isOpen || !mounted) return null;

  const { brand, stayDetails } = siteData;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book Your Stay at Parudeesa"
      data-lenis-prevent
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 lg:p-8 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl bg-[#fefff2] shadow-2xl border border-[#dbdcd3] max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close booking popup"
          className="absolute right-3.5 top-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 lg:bg-[#1e3f40]/10 lg:text-[#1e3f40] lg:hover:bg-[#1e3f40] lg:hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto lg:grid lg:grid-cols-12 lg:overflow-hidden">
          {/* LEFT PANEL: Parudeesa Information & Policies */}
          <div className="lg:col-span-5 bg-forest-gradient text-white p-6 sm:p-7 flex flex-col justify-between gap-6 lg:overflow-y-auto">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-white/95 p-1 flex items-center justify-center shrink-0">
                  <Image
                    src={brand.logo}
                    alt={brand.fullName}
                    width={36}
                    height={36}
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <Image
                    src={brand.logoText}
                    alt={brand.name}
                    width={116}
                    height={49}
                    className="h-8 w-auto object-contain"
                  />
                  <p className="text-[9.5px] uppercase tracking-[0.18em] text-[#eaf4e5]/85 mt-1">
                    {brand.subtitle}
                  </p>
                </div>
              </div>

              {/* Rate & Timings Highlight */}
              <div className="mt-5 rounded-xl border border-white/15 bg-white/10 p-4 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-semibold text-white">
                    {stayDetails.rateAmount}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-[#eaf4e5]">
                    {stayDetails.ratePeriod} • CP Plan
                  </span>
                </div>
                <p className="text-xs text-white/85">
                  {stayDetails.rateBasis}
                </p>
                <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#eaf4e5]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    In: {stayDetails.checkIn}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Out: {stayDetails.checkOut}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5" />
                    Couple Friendly
                  </span>
                </div>
              </div>

              {/* Direct Contact Cards */}
              <div className="mt-4 space-y-2.5">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/15 p-3 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366]">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-white/65">
                      WhatsApp Enquiry
                    </p>
                    <p className="text-xs font-medium text-white truncate">
                      {brand.whatsapp.display}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${brand.phone.number}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/15 p-3 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#eaf4e5]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-white/65">
                      Call Reservations
                    </p>
                    <p className="text-xs font-medium text-white truncate">
                      {brand.phone.display}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${brand.email}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/15 p-3 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#eaf4e5]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-white/65">
                      Email
                    </p>
                    <p className="text-xs font-medium text-white truncate">
                      {brand.email}
                    </p>
                  </div>
                </a>

                <a
                  href={brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/15 p-3 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#eaf4e5]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-white/65">
                      Location
                    </p>
                    <p className="text-xs font-medium text-white truncate">
                      {brand.location}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-white/75">
              <span>50% Advance • 24h Cancellation Window</span>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Parudeesa Instagram"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#eaf4e5]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{brand.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* RIGHT PANEL: Booking Form */}
          <div className="lg:col-span-7 bg-[#fefff2] p-6 sm:p-8 flex flex-col justify-center lg:overflow-y-auto">
            {submitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4e5] text-[#245748] mb-4">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-3xl text-[#1e3f40] uppercase tracking-wide">
                  Booking Request Ready
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#524a3a] max-w-sm leading-relaxed">
                  WhatsApp has opened with your preferred stay dates. Our team will confirm availability shortly.
                </p>
              </div>
            ) : (
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#245748]">
                  RESERVE YOUR ESCAPE
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1e3f40] uppercase tracking-wide mt-1">
                  Book Your Villa Stay
                </h2>
                <p className="text-xs sm:text-sm text-[#524a3a] mt-1 mb-5">
                  Share your preferred dates and guest details to check live availability on WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        maxLength={80}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] placeholder:text-[#a4aea4] focus:border-[#245748] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        maxLength={20}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] placeholder:text-[#a4aea4] focus:border-[#245748] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#245748]" />
                        <span>Check-In Date</span>
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] focus:border-[#245748] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1 flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#245748]" />
                        <span>Check-Out Date</span>
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] focus:border-[#245748] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1">
                        Villa Option
                      </label>
                      <select
                        value={villa}
                        onChange={(e) => setVilla(e.target.value)}
                        className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] focus:border-[#245748] focus:outline-none cursor-pointer"
                      >
                        {siteData.rooms.items.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                        <option value="Any Available Pool Villa">
                          Any Available Pool Villa
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1 flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#245748]" />
                        <span>Guests</span>
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] focus:border-[#245748] focus:outline-none cursor-pointer"
                      >
                        <option value="2 Adults (One Couple)">
                          2 Adults (One Couple)
                        </option>
                        <option value="2 Adults + 1 Child">
                          2 Adults + 1 Child
                        </option>
                        <option value="4 Adults (2 Villas)">
                          4 Adults (2 Villas)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#1e3f40] mb-1">
                      Special Requests
                    </label>
                    <textarea
                      rows={2}
                      maxLength={500}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Honeymoon decor, arrival time, or dietary notes..."
                      className="w-full rounded-xl border border-[#dbdcd3] bg-white px-3.5 py-2.5 text-sm text-[#212121] placeholder:text-[#a4aea4] focus:border-[#245748] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1e3f40] hover:bg-[#245748] text-white py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg hover:scale-[1.01] cursor-pointer"
                  >
                    <span>Confirm Availability on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
