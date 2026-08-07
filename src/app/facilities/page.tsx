"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { Waves, Dumbbell, Utensils, Users, Umbrella, Wifi, Baby, BookOpen } from "lucide-react";

const facilities = [
  { icon: Waves, title: "Swimming Pool", description: "Enjoy our stunning infinity pool overlooking the Bay of Bengal. Open daily with poolside service.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop", hours: "6:00 AM - 9:00 PM" },
  { icon: Umbrella, title: "Spa & Wellness", description: "Rejuvenate body and soul at our world-class spa offering traditional and modern treatments.", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop", hours: "9:00 AM - 9:00 PM" },
  { icon: Utensils, title: "Fine Dining Restaurant", description: "Savor exquisite local and international cuisine prepared by our award-winning chefs.", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", hours: "6:30 AM - 11:00 PM" },
  { icon: Users, title: "Conference Hall", description: "State-of-the-art meeting facilities for business events, weddings, and conferences.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop", hours: "On Request" },
  { icon: Dumbbell, title: "Fitness Center", description: "Fully equipped gym with modern equipment and personal training services available.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop", hours: "24/7" },
  { icon: Umbrella, title: "Private Beach", description: "Direct access to the golden sands of Cox's Bazar with exclusive beach service.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop", hours: "All Day" },
  { icon: Baby, title: "Kids Zone", description: "Dedicated children's area with supervised activities and entertainment.", image: "https://images.unsplash.com/photo-1540479859555-17af45c78642?w=600&h=400&fit=crop", hours: "9:00 AM - 6:00 PM" },
  { icon: BookOpen, title: "Library & Lounge", description: "A quiet retreat with curated books, newspapers, and comfortable seating.", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&h=400&fit=crop", hours: "8:00 AM - 10:00 PM" },
];

export default function FacilitiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Our Facilities" subtitle="World-class amenities for an unforgettable stay" />
        
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {facilities.map((facility, i) => (
                <AnimatedSection key={facility.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img src={facility.image} alt={facility.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 left-4 bg-[#0c4a6e] text-white p-2.5 rounded-xl">
                        <facility.icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{facility.title}</h3>
                      <p className="text-gray-600 mb-3">{facility.description}</p>
                      <p className="text-sm text-[#d4a574] font-medium">{facility.hours}</p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Amenities */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Additional Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Wifi, label: "Free Wi-Fi" },
                { icon: Baby, label: "Babysitting" },
                { icon: Users, label: "Concierge" },
                { icon: Dumbbell, label: "Yoga Classes" },
              ].map((item) => (
                <div key={item.label} className="text-center p-6 bg-white rounded-2xl shadow-sm">
                  <item.icon className="h-8 w-8 text-[#0c4a6e] mx-auto mb-3" />
                  <p className="font-medium text-gray-900">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
