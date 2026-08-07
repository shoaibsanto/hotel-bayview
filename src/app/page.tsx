"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedRooms from "@/components/FeaturedRooms";
import AmenitiesSection from "@/components/AmenitiesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import RestaurantPreview from "@/components/RestaurantPreview";
import GalleryPreview from "@/components/GalleryPreview";
import TestimonialSection from "@/components/TestimonialSection";
import SpecialOffers from "@/components/SpecialOffers";
import BookingCTA from "@/components/BookingCTA";
import GoogleMap from "@/components/GoogleMap";
import Footer from "@/components/Footer";
import { HotelJsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <HotelJsonLd />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedRooms />
        <AmenitiesSection />
        <WhyChooseUs />
        <RestaurantPreview />
        <GalleryPreview />
        <TestimonialSection />
        <SpecialOffers />
        <BookingCTA />
        <GoogleMap />
      </main>
      <Footer />
    </>
  );
}
