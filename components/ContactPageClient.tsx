"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  Users,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { siteData, getWhatsAppUrl } from "@/data/siteData";

export default function ContactPageClient() {
  const { brand, location, stayDetails } = siteData;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 Adults (One Couple)");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const safeName = name.trim().slice(0, 80);
    const safePhone = phone.trim().slice(0, 20);
    const safeEmail = email.trim().slice(0, 100);
    const safeMessage = message.trim().slice(0, 500);

    if (!safeName || !safePhone) return;

    const compiled = [
      "Hello Parudeesa Team! New Contact / Booking Enquiry:",
      "",
      `Name: ${safeName}`,
      `Phone: ${safePhone}`,
      safeEmail ? `Email: ${safeEmail}` : "",
      `Guests: ${guests}`,
      `Check-In: ${checkIn || "Flexible"} (2:00 PM)`,
      `Check-Out: ${checkOut || "Flexible"} (11:00 AM)`,
      safeMessage ? `Message: ${safeMessage}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    if (typeof window !== "undefined") {
      window.open(getWhatsAppUrl(compiled), "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setPhone("");
      setEmail("");
      setCheckIn("");
      setCheckOut("");
      setMessage("");
    }, 3000);
  };

  return (
    <div className="bg-[#fefff2] py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        {/* TOP 2-COLUMN SECTION: Left Direct Channels (WhatsApp, Instagram, Map, Call, Email) | Right Working Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: Contact Details & Social Channels */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-display text-xs sm:text-sm uppercase tracking-[0.22em] text-[#245748]">
                GET IN TOUCH
              </p>
              <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#1e3f40] mt-1">
                Connect With Parudeesa
              </h2>
              <p className="text-xs sm:text-sm text-[#524a3a] mt-2 leading-relaxed">
                Reach out directly on WhatsApp, Instagram, phone, or email for availability, couple stays, and directions to Vaduvanchal.
              </p>
            </div>

            <div className="space-y-3">
              {/* WhatsApp */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#dbdcd3] bg-white p-4 hover:border-[#245748] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#524a3a]">
                      WhatsApp Reservations
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#1e3f40]">
                      {brand.whatsapp.display}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#245748] group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Instagram */}
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#dbdcd3] bg-white p-4 hover:border-[#245748] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-instagram-gradient text-white shadow-sm group-hover:scale-105 transition-transform">
                    <InstagramIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#524a3a]">
                      Instagram
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#1e3f40]">
                      {brand.instagramHandle}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#245748] group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Phone */}
              <a
                href={`tel:${brand.phone.number}`}
                className="group flex items-center justify-between rounded-2xl border border-[#dbdcd3] bg-white p-4 hover:border-[#245748] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1e3f40] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#524a3a]">
                      Direct Call
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#1e3f40]">
                      {brand.phone.display}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#245748] group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${brand.email}`}
                className="group flex items-center justify-between rounded-2xl border border-[#dbdcd3] bg-white p-4 hover:border-[#245748] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#245748] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#524a3a]">
                      Email Address
                    </span>
                    <span className="block text-xs sm:text-sm font-semibold text-[#1e3f40] truncate">
                      {brand.email}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#245748] shrink-0 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Google Maps */}
              <a
                href={brand.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#dbdcd3] bg-white p-4 hover:border-[#245748] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eaf4e5] text-[#1e3f40] border border-[#dbdcd3] shadow-sm group-hover:scale-105 transition-transform">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#524a3a]">
                      Google Maps
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#1e3f40]">
                      {brand.location}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#245748] group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Stay Quick Summary */}
            <div className="rounded-2xl bg-[#eaf4e5]/70 border border-[#dbdcd3] p-5 space-y-2 text-xs text-[#1e3f40]">
              <div className="flex items-center justify-between font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#245748]" />
                  Check-in: {stayDetails.checkIn}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#245748]" />
                  Check-out: {stayDetails.checkOut}
                </span>
              </div>
              <p className="inline-flex items-center gap-1.5 text-[#245748] font-medium">
                <Heart className="h-3.5 w-3.5" />
                <span>
                  {stayDetails.rateAmount} {stayDetails.ratePeriod} • {stayDetails.rateBasis}
                </span>
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Working Contact & Booking Enquiry Form */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <div className="rounded-3xl bg-forest-gradient text-white p-6 sm:p-8 lg:p-10 shadow-2xl">
              {submitted ? (
                <div className="py-16 text-center flex flex-col items-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-[#eaf4e5] mb-4">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-3xl uppercase tracking-wider">
                    Enquiry Sent to WhatsApp
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-sm">
                    WhatsApp opened with your stay details. Our Parudeesa team will respond shortly.
                  </p>
                </div>
              ) : (
                <>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#eaf4e5] font-semibold">
                    DIRECT RESERVATIONS
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mt-1">
                    Send an Enquiry
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 mt-1 mb-6 font-light">
                    Fill in your details below — submitting sends your enquiry directly to our WhatsApp reservations desk.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          maxLength={80}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          maxLength={20}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          maxLength={100}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5 flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-[#eaf4e5]" />
                          <span>Guests</span>
                        </label>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white focus:border-white focus:outline-none cursor-pointer"
                        >
                          <option className="bg-[#101c1b] text-white" value="2 Adults (One Couple)">
                            2 Adults (One Couple)
                          </option>
                          <option className="bg-[#101c1b] text-white" value="2 Adults + 1 Child">
                            2 Adults + 1 Child
                          </option>
                          <option className="bg-[#101c1b] text-white" value="4 Adults (2 Villas)">
                            4 Adults (2 Villas)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5 flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#eaf4e5]" />
                          <span>Check-In Date</span>
                        </label>
                        <input
                          type="date"
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white focus:border-white focus:outline-none [color-scheme:dark]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5 flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#eaf4e5]" />
                          <span>Check-Out Date</span>
                        </label>
                        <input
                          type="date"
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white focus:border-white focus:outline-none [color-scheme:dark]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-white/85 font-semibold mb-1.5">
                        Message / Special Requests
                      </label>
                      <textarea
                        rows={3}
                        maxLength={500}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred villa, arrival time, or questions..."
                        className="w-full rounded-xl bg-black/25 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 focus:border-white focus:outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#eaf4e5] text-[#1e3f40] py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg hover:scale-[1.01] cursor-pointer"
                    >
                      <span>Send Enquiry via WhatsApp</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Location & Interactive Google Map */}
        <div
          data-aos="fade-up"
          className="pt-8 border-t border-[#dbdcd3] space-y-8"
        >
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-display text-sm uppercase tracking-[0.22em] text-[#245748]">
              LOCATION &amp; DIRECTIONS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-wide text-[#1e3f40] mt-1">
              Find Us in Vaduvanchal, Wayanad
            </h2>
            <p className="text-xs sm:text-sm text-[#524a3a] mt-2">
              {location.address.line1} • {location.address.locality},{" "}
              {location.address.district}, {location.address.state}
            </p>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-[#dbdcd3] shadow-xl bg-white min-h-[380px] sm:min-h-[440px]">
            <iframe
              title="Parudeesa Plantation Pool Villa Location in Vaduvanchal, Wayanad"
              src={location.mapEmbedUrl}
              className="w-full h-[380px] sm:h-[440px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="sm:absolute sm:bottom-5 sm:left-5 bg-[#fefff2]/95 backdrop-blur-md border border-[#dbdcd3] rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:max-w-lg m-3 sm:m-0">
              <div>
                <p className="font-display text-lg uppercase tracking-wider text-[#1e3f40]">
                  {location.address.line1}
                </p>
                <p className="text-xs text-[#524a3a] mt-0.5">
                  {location.address.locality}, {location.address.district},{" "}
                  {location.address.state}
                </p>
              </div>
              <a
                href={brand.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1e3f40] hover:bg-[#245748] text-white px-4 py-2 text-[11px] font-semibold uppercase tracking-wider shrink-0 transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
