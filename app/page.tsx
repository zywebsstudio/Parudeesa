import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import InstagramShowcase from "@/components/InstagramShowcase";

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
