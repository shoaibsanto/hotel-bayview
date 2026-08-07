"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import BookingForm from "@/components/BookingForm";
import { motion } from "framer-motion";
import { Users, Bed, Check } from "lucide-react";
import { RoomJsonLd } from "@/components/JsonLd";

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
  "ocean-view-suite": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=600&fit=crop",
  "beach-front-deluxe": "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&h=600&fit=crop",
  "royal-penthouse": "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=600&fit=crop",
  "garden-villa": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&h=600&fit=crop",
  "premium-twin": "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&h=600&fit=crop",
  "family-suite": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&h=600&fit=crop",
};

const fallbackImage = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=600&fit=crop";

const galleryImages = [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=300&fit=crop",
];

export default function RoomDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/rooms")
      .then((res) => res.json())
      .then((data) => {
        const found = (data.rooms || []).find((r: Room) => r.slug === slug);
        setRoom(found || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0c4a6e]" />
        </main>
        <Footer />
      </>
    );
  }

  if (!room) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Room Not Found</h1>
            <p className="text-gray-500 mb-8">The room you are looking for does not exist.</p>
            <a href="/rooms" className="bg-[#0c4a6e] text-white px-6 py-3 rounded-xl hover:bg-[#0a3d5e] transition-colors">
              View All Rooms
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const facilityList = room.facilities.split(",").map((f) => f.trim()).filter(Boolean);

  return (
    <>
      <RoomJsonLd
        name={room.name}
        description={room.description}
        price={room.price}
        image={roomImages[room.slug] || fallbackImage}
        slug={room.slug}
      />
      <Navbar />
      <main className="flex-1">
        {/* Hero Image */}
        <div className="relative h-[50vh] md:h-[60vh]">
          <img src={roomImages[room.slug] || fallbackImage} alt={room.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-8 left-0 right-0">
            <div className="max-w-7xl mx-auto px-4">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-white mb-2">
                {room.name}
              </motion.h1>
              <div className="flex items-center gap-4 text-white/80 text-sm">
                <span className="flex items-center gap-1"><Bed className="h-4 w-4" /> {room.bedType}</span>
                <span className="flex items-center gap-1"><Users className="h-4 w-4" /> Up to {room.maxGuests} guests</span>
              </div>
            </div>
          </div>
        </div>

        {/* Room Details */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <AnimatedSection>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Room</h2>
                    <p className="text-gray-600 leading-relaxed">{room.description}</p>
                  </div>
                </AnimatedSection>

                <AnimatedSection>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Facilities</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {facilityList.map((facility) => (
                        <div key={facility} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <div className="w-8 h-8 rounded-lg bg-[#0c4a6e]/10 flex items-center justify-center">
                            <Check className="h-4 w-4 text-[#0c4a6e]" />
                          </div>
                          <span className="text-sm text-gray-700">{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {galleryImages.map((img, i) => (
                        <img key={i} src={img} alt={`${room.name} gallery ${i + 1}`} className="rounded-xl object-cover w-full h-48" loading="lazy" />
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              {/* Booking Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                  <div className="mb-6">
                    <p className="text-3xl font-bold text-[#0c4a6e]">৳{room.price.toLocaleString()}</p>
                    <p className="text-gray-500">per night</p>
                  </div>
                  <BookingForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
