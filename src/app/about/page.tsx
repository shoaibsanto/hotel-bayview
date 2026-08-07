"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { Award, Heart, Shield, Users } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

const stats = [
  { number: "500+", label: "Happy Guests Monthly" },
  { number: "50+", label: "Luxury Rooms" },
  { number: "15+", label: "Years of Excellence" },
  { number: "4.9", label: "Guest Rating" },
];

const values = [
  { icon: Heart, title: "Hospitality", description: "We treat every guest like family with warm Bangladeshi hospitality." },
  { icon: Shield, title: "Quality", description: "Uncompromising standards in every aspect of our service." },
  { icon: Users, title: "Community", description: "Supporting local culture and sustainable tourism practices." },
  { icon: Award, title: "Excellence", description: "Consistently delivering exceptional experiences that exceed expectations." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
      />
      <Navbar />
      <main className="flex-1">
        <PageHero title="About Us" subtitle="Discover the story behind BayView Luxury Resort" />
        
        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <div className="space-y-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    A Legacy of <span className="text-[#0c4a6e]">Luxury</span> by the Sea
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Nestled along the pristine shores of Cox's Bazar, the world's longest natural sea beach, 
                    BayView Luxury Resort has been a beacon of hospitality since 2009. Our resort was born 
                    from a vision to create a world-class destination that celebrates the natural beauty of 
                    Bangladesh while delivering unparalleled luxury.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Over the years, we have welcomed guests from around the globe, each leaving with 
                    unforgettable memories of golden sunsets, warm hospitality, and the tranquil sound 
                    of waves. Our commitment to excellence has earned us recognition as one of South 
                    Asia's finest beach resorts.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    From our carefully curated rooms and suites to our award-winning restaurants and 
                    rejuvenating spa, every detail at BayView has been designed with your comfort in mind. 
                    We invite you to experience the magic that has made us a beloved destination for 
                    discerning travelers.
                  </p>
                </div>
              </AnimatedSection>
              <AnimatedSection>
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop" alt="Resort exterior" className="rounded-2xl shadow-lg" />
                  <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop" alt="Luxury room" className="rounded-2xl shadow-lg mt-8" />
                  <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop" alt="Beach view" className="rounded-2xl shadow-lg -mt-4" />
                  <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&h=300&fit=crop" alt="Pool" className="rounded-2xl shadow-lg mt-4" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-[#0c4a6e]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-4xl md:text-5xl font-bold text-[#d4a574]">{stat.number}</p>
                  <p className="text-white/80 mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatedSection>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#0c4a6e] mb-4">Our Mission</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To provide an extraordinary hospitality experience that seamlessly blends luxury, 
                    comfort, and authentic Bangladeshi culture. We strive to be the preferred destination 
                    for travelers seeking unforgettable moments by the Bay of Bengal.
                  </p>
                </div>
              </AnimatedSection>
              <AnimatedSection>
                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <h3 className="text-2xl font-bold text-[#d4a574] mb-4">Our Vision</h3>
                  <p className="text-gray-600 leading-relaxed">
                    To be recognized globally as Bangladesh's premier luxury beach resort, setting new 
                    standards in hospitality while preserving and celebrating the natural beauty and 
                    cultural heritage of Cox's Bazar for future generations.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, i) => (
                <AnimatedSection key={value.title}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#0c4a6e] text-white flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-sm text-gray-500">{value.description}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Leadership Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Rahman Ahmed", role: "General Manager", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" },
                { name: "Fatima Khan", role: "Head of Hospitality", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face" },
                { name: "Karim Hassan", role: "Executive Chef", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" },
                { name: "Nadia Rahman", role: "Spa Director", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face" },
              ].map((person, i) => (
                <AnimatedSection key={person.name}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <img src={person.img} alt={person.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg" />
                    <h3 className="font-semibold text-gray-900">{person.name}</h3>
                    <p className="text-sm text-[#0c4a6e]">{person.role}</p>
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
