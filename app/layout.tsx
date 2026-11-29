import type { Metadata } from "next";
import SmoothScroll from "@/components/smooth-scroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import FloatingSocialButtons from "@/components/FloatingSocialButtons";
import BookingModal from "@/components/BookingModal";
import { siteData } from "@/data/siteData";
import "lenis/dist/lenis.css";
import "aos/dist/aos.css";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default:
      "Parudeesa | An Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    template: "%s | Parudeesa Plantation Pool Villa",
  },
  description:
    "Parudeesa is an aesthetic, couple-friendly plantation pool villa in Vaduvanchal, Wayanad. Enjoy private infinity pools, complimentary breakfast, evening tea & snacks, sky deck views, and indoor games at ₹8,500 per night.",
  keywords: [
    "Parudeesa Plantation Pool Villa",
    "Resort in Wayanad",
    "Aesthetic Pool Villa Wayanad",
    "Couple Friendly Resort Wayanad",
    "Vaduvanchal Pool Villa",
    "Private Pool Cottage Wayanad",
    "Plantation Resort Wayanad",
  ],
  authors: [{ name: "Parudeesa Plantation Pool Villa" }],
  creator: "Zywebs",
  icons: {
    icon: [{ url: "/logo/logo.png", type: "image/png" }],
    shortcut: "/logo/logo.png",
    apple: "/logo/logo.png",
  },
  openGraph: {
    title:
      "Parudeesa | An Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    description:
      "An intimate couple-friendly plantation pool villa retreat in Vaduvanchal, Wayanad with private infinity pools and breakfast included.",
    siteName: "Parudeesa Plantation Pool Villa",
    images: [
      {
        url: "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
        width: 1280,
        height: 960,
        alt: "Parudeesa Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Parudeesa | An Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    description:
      "Couple-friendly plantation pool villas in Vaduvanchal, Wayanad — ₹8,500/night on CP with private plunge pool & breakfast.",
    images: [
      "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: siteData.brand.fullName,
    description: siteData.brand.shortDescription,
    telephone: siteData.brand.phone.number,
    email: siteData.brand.email,
    image: [
      "/imgs/parudeesa-plantation-pool-villa-vaduvanchal-resort-wayanad.jpeg",
      "/imgs/parudeesa-aesthetic-plantation-pool-villa-resort-wayanad.jpeg",
      "/imgs/parudeesa-private-infinity-pool-deck-resort-wayanad.jpeg",
    ],
    priceRange: "₹8,500 / night",
    checkinTime: "14:00",
    checkoutTime: "11:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteData.location.address.line1,
      addressLocality: siteData.location.address.locality,
      addressRegion: siteData.location.address.district,
      addressCountry: "IN",
    },
    hasMap: siteData.brand.googleMapsUrl,
    sameAs: [siteData.brand.instagram],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Infinity Pool",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Complimentary Breakfast (CP)",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Welcome Drink & Evening Tea & Snacks",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Free Wi-Fi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Parking",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Indoor Games",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Couple Friendly Property",
        value: true,
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="bg-[#fefff2] text-[#212121] antialiased selection:bg-[#245748] selection:text-white">
        <SmoothScroll>
          <div className="relative min-h-screen flex flex-col bg-[#fefff2] text-[#212121]">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <MobileBottomNav />
            <FloatingSocialButtons />
            <BookingModal />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
