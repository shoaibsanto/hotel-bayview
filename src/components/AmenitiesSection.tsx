import Link from "next/link";
import {
  Waves,
  Sparkles,
  UtensilsCrossed,
  Building2,
  Umbrella,
  Dumbbell,
  ConciergeBell,
  Wifi,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";

const amenities = [
  {
    icon: Waves,
    title: "Swimming Pool",
    description: "Infinity pool overlooking the Bay of Bengal",
  },
  {
    icon: Sparkles,
    title: "Spa & Wellness",
    description: "Rejuvenating treatments and holistic therapies",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "World-class cuisine with ocean views",
  },
  {
    icon: Building2,
    title: "Conference Hall",
    description: "State-of-the-art business facilities",
  },
  {
    icon: Umbrella,
    title: "Beach Access",
    description: "Direct access to pristine sandy beach",
  },
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description: "Modern gym with personal trainers",
  },
  {
    icon: ConciergeBell,
    title: "Room Service",
    description: "24/7 in-room dining and service",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "High-speed internet throughout the resort",
  },
];

export default function AmenitiesSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="World-Class Amenities"
            subtitle="Indulge in our extensive range of premium facilities designed to make your stay truly exceptional."
          />
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <AnimatedSection key={amenity.title} delay={index * 0.08}>
                <div className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white p-6 text-center transition-all duration-300 hover:border-[#0c4a6e]/20 hover:shadow-lg hover:shadow-[#0c4a6e]/5">
                  {/* Background Accent */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0c4a6e]/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                  <div className="relative z-10">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0c4a6e]/5 transition-colors group-hover:bg-[#d4a574]/10">
                      <Icon className="h-8 w-8 text-[#0c4a6e] transition-colors group-hover:text-[#d4a574]" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#0c4a6e]">
                      {amenity.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
