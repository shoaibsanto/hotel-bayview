import Link from "next/link";
import { Bed, Users, Maximize, Wifi, Coffee, Eye } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";

const featuredRooms = [
  {
    id: 1,
    name: "Ocean View Suite",
    price: 12500,
    currency: "BDT",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
    bedType: "King Bed",
    maxGuests: 3,
    size: "65 m²",
    features: ["Sea View", "Balcony", "Mini Bar"],
    slug: "ocean-view-suite",
  },
  {
    id: 2,
    name: "Premium Deluxe Room",
    price: 9500,
    currency: "BDT",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    bedType: "Queen Bed",
    maxGuests: 2,
    size: "48 m²",
    features: ["Garden View", "Workspace", "Rain Shower"],
    slug: "premium-deluxe-room",
  },
  {
    id: 3,
    name: "Beachfront Villa",
    price: 22000,
    currency: "BDT",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    bedType: "King Bed",
    maxGuests: 4,
    size: "120 m²",
    features: ["Beach Access", "Private Pool", "Butler Service"],
    slug: "beachfront-villa",
  },
  {
    id: 4,
    name: "Royal Penthouse",
    price: 35000,
    currency: "BDT",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    bedType: "King Bed + Sofa",
    maxGuests: 5,
    size: "200 m²",
    features: ["Panoramic View", "Jacuzzi", "Private Terrace"],
    slug: "royal-penthouse",
  },
];

export default function FeaturedRooms() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Our Luxury Rooms"
            subtitle="Discover our elegantly designed rooms and suites, each offering a unique blend of comfort, style, and breathtaking views."
          />
        </AnimatedSection>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRooms.map((room, index) => (
            <AnimatedSection key={room.id} delay={index * 0.1}>
              <div className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <Link
                    href={`/rooms/${room.slug}`}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 rounded-lg bg-white px-5 py-2 text-sm font-semibold text-[#0c4a6e] opacity-0 shadow-lg transition-all duration-300 hover:bg-[#0c4a6e] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    View Details
                  </Link>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-[#0c4a6e]">
                    {room.name}
                  </h3>
                  <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Bed className="h-3.5 w-3.5" />
                      {room.bedType}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {room.maxGuests}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize className="h-3.5 w-3.5" />
                      {room.size}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {room.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-[#0c4a6e]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <div>
                      <span className="text-xl font-bold text-[#0c4a6e]">
                        ৳{room.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-gray-400"> /night</span>
                    </div>
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="rounded-lg bg-[#d4a574] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#c49564]"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* View All Link */}
        <AnimatedSection delay={0.4}>
          <div className="mt-12 text-center">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[#0c4a6e] px-6 py-3 text-sm font-semibold text-[#0c4a6e] transition-colors hover:bg-[#0c4a6e] hover:text-white"
            >
              View All Rooms
              <Eye className="h-4 w-4" />
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
