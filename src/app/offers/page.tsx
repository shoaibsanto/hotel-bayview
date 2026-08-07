"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Tag, Users } from "lucide-react";

const offers = [
  {
    title: "Honeymoon Special",
    discount: "25% OFF",
    description: "Celebrate your love with a romantic getaway. Includes champagne, couple spa, candlelit dinner, and room upgrade.",
    validTill: "December 31, 2026",
    originalPrice: "৳35,000",
    offerPrice: "৳26,250",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop",
    features: ["3 Nights Stay", "Daily Breakfast", "Couple Spa", "Candlelit Dinner"],
  },
  {
    title: "Weekend Escape",
    discount: "20% OFF",
    description: "Perfect weekend retreat with beach access, pool, and fine dining. Recharge for the week ahead.",
    validTill: "Ongoing",
    originalPrice: "৳20,000",
    offerPrice: "৳16,000",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop",
    features: ["2 Nights Stay", "Breakfast & Dinner", "Pool Access", "Beach Activities"],
  },
  {
    title: "Family Fun Package",
    discount: "30% OFF",
    description: "The ultimate family vacation with kids activities, family suites, and unlimited entertainment.",
    validTill: "August 31, 2026",
    originalPrice: "৳45,000",
    offerPrice: "৳31,500",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&h=400&fit=crop",
    features: ["Family Suite", "Kids Activities", "All Meals", "Water Park"],
  },
];

export default function OffersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Special Offers" subtitle="Exclusive deals for an unforgettable stay" />
        
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="space-y-8">
              {offers.map((offer, i) => (
                <AnimatedSection key={offer.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-gray-50 rounded-2xl overflow-hidden"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <div className="relative">
                        <img src={offer.image} alt={offer.title} className="w-full h-64 lg:h-full object-cover" />
                        <span className="absolute top-4 left-4 bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-lg">
                          {offer.discount}
                        </span>
                      </div>
                      <div className="p-8 flex flex-col justify-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-3">{offer.title}</h3>
                        <p className="text-gray-600 mb-4">{offer.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {offer.features.map((f) => (
                            <span key={f} className="bg-white px-3 py-1 rounded-full text-sm text-gray-600 border border-gray-200">{f}</span>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-gray-400 line-through text-lg">{offer.originalPrice}</span>
                          <span className="text-2xl font-bold text-[#0c4a6e]">{offer.offerPrice}</span>
                          <span className="text-sm text-gray-500">/person</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                          <Clock className="h-4 w-4" /> Valid till: {offer.validTill}
                        </div>
                        <Link
                          href="/booking"
                          className="inline-flex items-center justify-center bg-[#d4a574] hover:bg-[#c49564] text-white font-semibold px-8 py-3 rounded-xl transition-colors"
                        >
                          Book This Offer
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
