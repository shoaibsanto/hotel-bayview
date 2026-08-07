"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { Bed, Users, Star } from "lucide-react";

interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  maxGuests: number;
  bedType: string;
  facilities: string;
  isAvailable: boolean;
}

const roomImages: Record<string, string> = {
  "ocean-view-suite": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
  "beach-front-deluxe": "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop",
  "royal-penthouse": "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
  "garden-villa": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop",
  "premium-twin": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&h=400&fit=crop",
  "family-suite": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
};

const fallbackImage = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop";

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/rooms")
      .then((res) => res.json())
      .then((data) => {
        setRooms(data.rooms || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Our Rooms & Suites" subtitle="Luxurious accommodations with breathtaking ocean views" />
        
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c4a6e]" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {rooms.map((room) => (
                  <AnimatedSection key={room.id}>
                    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl border border-gray-100">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={roomImages[room.slug] || fallbackImage}
                          alt={room.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur-sm">
                          <Star className="h-3.5 w-3.5 fill-[#d4a574] text-[#d4a574]" />
                          <span className="text-xs font-semibold text-gray-700">5.0</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#0c4a6e]">{room.name}</h3>
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1.5">
                            <Bed className="h-4 w-4 text-[#0c4a6e]/60" />
                            {room.bedType}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Users className="h-4 w-4 text-[#0c4a6e]/60" />
                            {room.maxGuests} Guests
                          </span>
                        </div>
                        {room.facilities && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {room.facilities.split(",").slice(0, 3).map((f) => (
                              <span key={f} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs text-[#0c4a6e]">
                                {f.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                          <div>
                            <span className="text-2xl font-bold text-[#0c4a6e]">৳{room.price.toLocaleString()}</span>
                            <span className="text-sm text-gray-400"> /night</span>
                          </div>
                          <div className="flex gap-2">
                            <Link href={`/rooms/${room.slug}`} className="inline-flex items-center justify-center rounded-lg border border-[#0c4a6e]/20 px-4 py-2 text-sm font-medium text-[#0c4a6e] hover:bg-[#0c4a6e] hover:text-white transition-colors">
                              Details
                            </Link>
                            <Link href="/booking" className="inline-flex items-center justify-center rounded-lg bg-[#d4a574] px-4 py-2 text-sm font-medium text-white hover:bg-[#c49564] transition-colors">
                              Book Now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
