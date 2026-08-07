"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import BookingCTA from "@/components/BookingCTA";
import { motion } from "framer-motion";

const services = [
  { name: "Traditional Bangladeshi Massage", duration: "60 min", price: "৳3,500", description: "Deep tissue massage using traditional techniques and aromatic oils." },
  { name: "Ocean Breeze Facial", duration: "45 min", price: "৳4,000", description: "Rejuvenating facial with marine collagen and sea mineral extracts." },
  { name: "Coconut Body Wrap", duration: "90 min", price: "৳5,500", description: "Full body treatment with fresh coconut and tropical botanicals." },
  { name: "Aromatherapy Session", duration: "60 min", price: "৳3,800", description: "Essential oil therapy tailored to your relaxation needs." },
  { name: "Hot Stone Therapy", duration: "75 min", price: "৳4,500", description: "Heated basalt stones to relieve tension and promote circulation." },
  { name: "Foot Reflexology", duration: "30 min", price: "৳2,000", description: "Targeted pressure point therapy for ultimate foot relaxation." },
];

const packages = [
  { name: "Sunrise Bliss", duration: "3 hours", price: "৳8,000", includes: ["60 min Massage", "45 min Facial", "30 min Foot Reflexology", "Herbal Tea"] },
  { name: "BayView Signature", duration: "4 hours", price: "৳12,000", includes: ["90 min Body Wrap", "60 min Massage", "45 min Facial", "Lunch", "Pool Access"] },
  { name: "Couples Retreat", duration: "5 hours", price: "৳20,000", includes: ["90 min Massage x2", "Facial x2", "Champagne", "Private Suite", "Dinner"] },
];

export default function SpaPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Spa & Wellness" subtitle="Rejuvenate your body and soul" />
        
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-gray-900">
                    Your Sanctuary of <span className="text-[#d4a574]">Tranquility</span>
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Our spa draws inspiration from ancient Bangladeshi wellness traditions and 
                    modern therapeutic techniques. Nestled in a serene setting with ocean sounds 
                    as your soundtrack, our treatments are designed to restore balance and promote 
                    deep relaxation.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Each treatment uses premium natural ingredients sourced locally, including 
                    coconut oil, turmeric, and sea minerals from the Bay of Bengal.
                  </p>
                </div>
              </AnimatedSection>
              <AnimatedSection>
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop" alt="Spa treatment" className="rounded-2xl shadow-lg" />
                  <img src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=400&h=300&fit=crop" alt="Spa interior" className="rounded-2xl shadow-lg mt-6" />
                  <img src="https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=400&h=300&fit=crop" alt="Relaxation" className="rounded-2xl shadow-lg col-span-2" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Spa Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <AnimatedSection key={service.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
                  >
                    <h3 className="font-semibold text-gray-900 mb-1">{service.name}</h3>
                    <p className="text-sm text-gray-500 mb-3">{service.description}</p>
                    <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                      <span className="text-sm text-gray-500">{service.duration}</span>
                      <span className="font-bold text-[#0c4a6e]">{service.price}</span>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Packages */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Relaxation Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {packages.map((pkg, i) => (
                <AnimatedSection key={pkg.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`rounded-2xl p-6 ${i === 1 ? "bg-[#0c4a6e] text-white ring-4 ring-[#d4a574]" : "bg-gray-50"}`}
                  >
                    {i === 1 && <span className="inline-block bg-[#d4a574] text-white text-xs font-bold px-3 py-1 rounded-full mb-3">MOST POPULAR</span>}
                    <h3 className="text-xl font-bold mb-1">{pkg.name}</h3>
                    <p className={`text-sm mb-4 ${i === 1 ? "text-white/70" : "text-gray-500"}`}>{pkg.duration}</p>
                    <p className="text-3xl font-bold mb-4">{pkg.price}</p>
                    <ul className="space-y-2 mb-6">
                      {pkg.includes.map((item) => (
                        <li key={item} className={`text-sm ${i === 1 ? "text-white/80" : "text-gray-600"}`}>✓ {item}</li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}
