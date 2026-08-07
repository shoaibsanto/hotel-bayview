"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import BookingCTA from "@/components/BookingCTA";
import { motion } from "framer-motion";
import Link from "next/link";

const menuHighlights = [
  {
    category: "Appetizers",
    items: [
      { name: "Grilled Tiger Prawns", price: "৳1,800", desc: "Fresh jumbo prawns with tamarind glaze" },
      { name: "Bangladeshi Fish Cake", price: "৳900", desc: "Hilsa fish cake with mustard aioli" },
      { name: "Coconut Soup", price: "৳700", desc: "Traditional coconut broth with lemongrass" },
    ],
  },
  {
    category: "Main Course",
    items: [
      { name: "Pan-Seared Sea Bass", price: "৳3,200", desc: "With mango salsa and saffron risotto" },
      { name: "Cox's Bazar Lobster", price: "৳5,500", desc: "Grilled whole lobster with garlic butter" },
      { name: "Lamb Korma", price: "৳2,400", desc: "Slow-cooked with aromatic spices" },
      { name: "Vegetable Biryani", price: "৳1,200", desc: "Fragrant rice with seasonal vegetables" },
    ],
  },
  {
    category: "Desserts",
    items: [
      { name: "Mango Sticky Rice", price: "৳800", desc: "Fresh mango with coconut cream" },
      { name: "Chocolate Fondant", price: "৳900", desc: "Dark chocolate with vanilla ice cream" },
      { name: "Chomchom Platter", price: "৳600", desc: "Traditional Bengali sweet assortment" },
    ],
  },
  {
    category: "Beverages",
    items: [
      { name: "Fresh Coconut Water", price: "৳300", desc: "Straight from the tree" },
      { name: "Mango Lassi", price: "৳400", desc: "Creamy yogurt drink" },
      { name: "Signature Cocktail", price: "৳800", desc: "BayView Sunset Special" },
    ],
  },
];

export default function RestaurantPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Our Restaurant" subtitle="A culinary journey through Bangladesh and beyond" />
        
        {/* Hero Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-gray-900">
                    The <span className="text-[#d4a574]">Oceanfront</span> Restaurant
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Our signature restaurant offers an unforgettable dining experience with panoramic 
                    views of the Bay of Bengal. Watch the sun dip below the horizon as you savor 
                    dishes crafted from the freshest local ingredients and seafood caught daily by 
                    Cox's Bazar fishermen.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Our executive chef brings 20 years of culinary expertise, blending traditional 
                    Bangladeshi flavors with modern international techniques to create dishes that 
                    delight both the eye and the palate.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="bg-gray-50 px-4 py-2 rounded-xl">
                      <p className="text-sm text-gray-500">Breakfast</p>
                      <p className="font-semibold text-gray-900">6:30 - 10:30 AM</p>
                    </div>
                    <div className="bg-gray-50 px-4 py-2 rounded-xl">
                      <p className="text-sm text-gray-500">Lunch</p>
                      <p className="font-semibold text-gray-900">12:00 - 3:00 PM</p>
                    </div>
                    <div className="bg-gray-50 px-4 py-2 rounded-xl">
                      <p className="text-sm text-gray-500">Dinner</p>
                      <p className="font-semibold text-gray-900">6:30 - 11:00 PM</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection>
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop" alt="Fine dining" className="rounded-2xl shadow-lg" />
                  <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop" alt="Chef preparing food" className="rounded-2xl shadow-lg mt-8" />
                  <img src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=400&h=300&fit=crop" alt="Cocktails" className="rounded-2xl shadow-lg -mt-4" />
                  <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop" alt="Ocean view dining" className="rounded-2xl shadow-lg mt-4" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Menu */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Menu Highlights</h2>
            <p className="text-center text-gray-500 mb-12">A selection of our finest dishes</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {menuHighlights.map((section, i) => (
                <AnimatedSection key={section.category}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm"
                  >
                    <h3 className="text-xl font-bold text-[#0c4a6e] mb-4 pb-3 border-b border-gray-100">{section.category}</h3>
                    <div className="space-y-4">
                      {section.items.map((item) => (
                        <div key={item.name} className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{item.name}</p>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                          </div>
                          <p className="font-semibold text-[#d4a574] ml-4">{item.price}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Chef */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=500&fit=crop" alt="Executive Chef" className="rounded-2xl shadow-lg" />
              </AnimatedSection>
              <AnimatedSection>
                <div className="space-y-4">
                  <p className="text-[#d4a574] font-semibold">Meet Our Chef</p>
                  <h2 className="text-3xl font-bold text-gray-900">Chef Karim Hassan</h2>
                  <p className="text-gray-600 leading-relaxed">
                    With two decades of culinary mastery spanning kitchens in Dhaka, Dubai, and 
                    Bangkok, Chef Karim brings a unique fusion of South Asian heritage and 
                    international flair to every plate. His passion for using locally sourced, 
                    sustainable ingredients has earned him recognition at numerous culinary events.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Under his direction, The Oceanfront has been named one of Asia's top beachfront 
                    dining destinations.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}
