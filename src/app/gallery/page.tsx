"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { X } from "lucide-react";

const categories = ["All", "Rooms", "Restaurant", "Pool", "Beach", "Spa"];

const galleryItems = [
  { id: 1, title: "Ocean View Suite", category: "Rooms", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop" },
  { id: 2, title: "Resort Pool", category: "Pool", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop" },
  { id: 3, title: "Beach Sunset", category: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop" },
  { id: 4, title: "Fine Dining", category: "Restaurant", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop" },
  { id: 5, title: "Royal Penthouse", category: "Rooms", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop" },
  { id: 6, title: "Spa Treatment", category: "Spa", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop" },
  { id: 7, title: "Beach Walk", category: "Beach", image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=400&fit=crop" },
  { id: 8, title: "Deluxe Room", category: "Rooms", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop" },
  { id: 9, title: "Infinity Pool", category: "Pool", image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&h=400&fit=crop" },
  { id: 10, title: "Cocktail Bar", category: "Restaurant", image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop" },
  { id: 11, title: "Spa Wellness", category: "Spa", image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&h=400&fit=crop" },
  { id: 12, title: "Garden Villa", category: "Rooms", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filtered = activeCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Gallery" subtitle="Visual journey through BayView Luxury Resort" />
        
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-[#0c4a6e] text-white shadow-lg"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((item, i) => (
                <AnimatedSection key={item.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="group cursor-pointer relative overflow-hidden rounded-2xl"
                    onClick={() => setLightboxImage(item.image)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-white/70">{item.category}</p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
          <button className="absolute top-4 right-4 text-white hover:text-gray-300 z-10" onClick={() => setLightboxImage(null)}>
            <X className="h-8 w-8" />
          </button>
          <img src={lightboxImage} alt="Gallery" className="max-w-full max-h-[90vh] rounded-2xl object-contain" />
        </div>
      )}

      <Footer />
    </>
  );
}
