import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactPageClient from "@/components/ContactPageClient";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact & Direct Booking | Parudeesa Vaduvanchal, Wayanad",
  description:
    "Book Parudeesa Plantation Pool Villa directly in Vaduvanchal, Wayanad. Call or WhatsApp +91 70251 91179, email parudeesaplantationpoolvillas@gmail.com, check Google Maps location, or submit an enquiry.",
  keywords: [
    "Contact Parudeesa",
    "Parudeesa Phone Number",
    "Parudeesa Booking WhatsApp",
    "Parudeesa Plantation Location Vaduvanchal",
    "Wayanad Pool Villa Direct Booking",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Booking | Parudeesa Plantation Pool Villa Wayanad",
    description:
      "Reach Parudeesa in Vaduvanchal, Wayanad via WhatsApp (+91 70251 91179), phone, Instagram, or direct enquiry form.",
    images: [siteData.pageBanners.contact.image],
  },
};

export default function ContactPage() {
  const banner = siteData.pageBanners.contact;

  return (
    <>
      <PageBanner
        title={banner.title}
        image={banner.image}
        alt={banner.alt}
      />
      <ContactPageClient />
    </>
  );
}
