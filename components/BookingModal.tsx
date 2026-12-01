"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle2 } from "lucide-react";
import { siteData, getWhatsAppUrl } from "@/data/siteData";

const emptySubscribe = () => () => {};

interface FloatingFieldProps {
  id: string;
  label: string;
  active: boolean;
  children: React.ReactNode;
}

function FloatingField({ id, label, active, children }: FloatingFieldProps) {
  return (
    <div className="relative">
      {active && (
        <label
          htmlFor={id}
          className="pointer-events-none absolute -top-2.5 left-3 z-10 rounded-t-md bg-white px-2.5 pt-0.5 text-[11px] font-medium leading-tight text-[#1e3f40]"
        >
          {label}
        </label>
      )}
      {children}
    </div>
  );
}

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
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

  const { stayDetails } = siteData;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enquire Now at Parudeesa"
      data-lenis-prevent
      onClick={() => setIsOpen(false)}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px]"
      >
        {/* Top-Left Circular Dark Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close booking popup"
          className="absolute -left-3 -top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#0b0d0d] text-white shadow-xl border border-white/15 hover:bg-[#1e3f40] transition-transform duration-200 hover:scale-105 cursor-pointer"
        >
          <X className="h-4 w-4 stroke-[2.5]" />
        </button>

        {/* Premium Dark Forest Single-Form Card with Sweeping Bottom-Right Corner */}
        <div className="w-full min-h-[60svh] max-h-[100vh] overflow-y-auto bg-[#163d34] text-white rounded-tl-md rounded-tr-[28px] rounded-bl-md rounded-br-[52px] sm:rounded-br-[64px] px-6 py-7 sm:px-8 sm:py-8 shadow-2xl border border-white/10">
          {submitted ? (
            <div className="py-10 text-center flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-[#eaf4e5] mb-4">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-display text-3xl text-white uppercase tracking-wide">
                Enquiry Ready
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-xs leading-relaxed">
                WhatsApp has opened with your Parudeesa stay details. Our team will respond shortly.
              </p>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-3xl sm:text-[2.2rem] font-normal uppercase tracking-[0.06em] text-[#eaf4e5]/85 leading-none">
                ENQUIRE NOW
              </h2>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/65 mt-1.5 mb-5">
                {stayDetails.rateAmount} / Night (CP) • Vaduvanchal, Wayanad
              </p>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <FloatingField
                  id="booking-name"
                  label="Name"
                  active={focusedField === "name" || fullName.trim().length > 0}
                >
                  <input
                    id="booking-name"
                    required
                    type="text"
                    maxLength={80}
                    value={fullName}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={focusedField === "name" ? "" : "Name"}
                    className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#1e3f40] placeholder:text-[#4b5854] focus:outline-none shadow-xs"
                  />
                </FloatingField>

                <FloatingField
                  id="booking-phone"
                  label="Contact"
                  active={focusedField === "phone" || phone.trim().length > 0}
                >
                  <input
                    id="booking-phone"
                    required
                    type="tel"
                    maxLength={20}
                    value={phone}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={focusedField === "phone" ? "" : "Contact"}
                    className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#1e3f40] placeholder:text-[#4b5854] focus:outline-none shadow-xs"
                  />
                </FloatingField>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <FloatingField
                    id="booking-checkin"
                    label="Check-In"
                    active={true}
                  >
                    <input
                      id="booking-checkin"
                      type="date"
                      value={checkIn}
                      onFocus={() => setFocusedField("checkin")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-xl bg-white px-3.5 py-3 text-xs sm:text-sm text-[#1e3f40] focus:outline-none shadow-xs"
                    />
                  </FloatingField>

                  <FloatingField
                    id="booking-checkout"
                    label="Check-Out"
                    active={true}
                  >
                    <input
                      id="booking-checkout"
                      type="date"
                      value={checkOut}
                      onFocus={() => setFocusedField("checkout")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-xl bg-white px-3.5 py-3 text-xs sm:text-sm text-[#1e3f40] focus:outline-none shadow-xs"
                    />
                  </FloatingField>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <FloatingField
                    id="booking-villa"
                    label="Villa"
                    active={true}
                  >
                    <select
                      id="booking-villa"
                      value={villa}
                      onChange={(e) => setVilla(e.target.value)}
                      className="w-full rounded-xl bg-white px-3.5 py-3 text-xs sm:text-sm text-[#1e3f40] focus:outline-none shadow-xs cursor-pointer"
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
                  </FloatingField>

                  <FloatingField
                    id="booking-guests"
                    label="Guests"
                    active={true}
                  >
                    <select
                      id="booking-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-xl bg-white px-3.5 py-3 text-xs sm:text-sm text-[#1e3f40] focus:outline-none shadow-xs cursor-pointer"
                    >
                      <option value="2 Adults (One Couple)">
                        2 Adults (Couple)
                      </option>
                      <option value="2 Adults + 1 Child">
                        2 Adults + 1 Child
                      </option>
                      <option value="4 Adults (2 Villas)">
                        4 Adults (2 Villas)
                      </option>
                    </select>
                  </FloatingField>
                </div>

                <div className="pt-1">
                  <FloatingField
                    id="booking-notes"
                    label="Messages"
                    active={focusedField === "notes" || notes.trim().length > 0}
                  >
                    <textarea
                      id="booking-notes"
                      rows={3}
                      maxLength={500}
                      value={notes}
                      onFocus={() => setFocusedField("notes")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={focusedField === "notes" ? "" : "Messages"}
                      className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#1e3f40] placeholder:text-[#4b5854] focus:outline-none shadow-xs resize-none"
                    />
                  </FloatingField>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="rounded-lg bg-[#5b665d] hover:bg-[#eaf4e5] hover:text-[#163d34] text-white py-2.5 px-7 font-display text-sm uppercase tracking-[0.14em] transition-all duration-300 shadow-md cursor-pointer"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
