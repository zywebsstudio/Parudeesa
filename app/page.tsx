import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import InstagramShowcase from "@/components/InstagramShowcase";
import { SITE_URL } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Parudeesa | Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
  description:
    "Welcome to Parudeesa — an aesthetic, couple-friendly plantation pool villa in Vaduvanchal, Wayanad featuring private infinity plunge pools, complimentary breakfast (CP), evening tea & snacks, sky deck views, and indoor games at ₹8,500 per night.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: SITE_URL,
    title: "Parudeesa | Aesthetic Plantation Pool Villa in Vaduvanchal, Wayanad",
    description:
      "Intimate couple-friendly plantation pool villa in Vaduvanchal, Wayanad — private infinity pool, sky deck, and breakfast included.",
  },
};

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. About Us */}
      <About />

      {/* 3. Rooms */}
      <Rooms />

      {/* 4. Facility */}
      <Facilities />

      {/* 5. Gallery */}
      <Gallery />

      {/* 6. Testimonial */}
      <Testimonials />

      {/* 7. Insta */}
      <InstagramShowcase />
    </>
  );
}
