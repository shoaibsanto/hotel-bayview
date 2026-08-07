"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import BookingCTA from "@/components/BookingCTA";

const halls = [
  {
    name: "The Grand Ballroom",
    capacity: 500,
    size: "8,000 sq ft",
    price: "৳150,000/day",
    features: ["Stage & Sound System", "LED Screen", "Full Catering", "Valet Parking"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
  },
  {
    name: "Ocean View Conference Room",
    capacity: 100,
    size: "2,500 sq ft",
    price: "৳50,000/day",
    features: ["Projector & Screen", "Whiteboard", "Video Conferencing", "Coffee Service"],
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=600&h=400&fit=crop",
  },
  {
    name: "Board Room",
    capacity: 20,
    size: "600 sq ft",
    price: "৳25,000/day",
    features: ["Smart TV", "Video Conferencing", "Minibar", "Stationery"],
    image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=600&h=400&fit=crop",
  },
];

export default function ConferencePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Conference Hall" subtitle="Professional event spaces for meetings, weddings, and conferences" />
        
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <AnimatedSection>
              <div className="text-center mb-12 max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Versatile Event Spaces
                </h2>
                <p className="text-gray-600">
                  From intimate board meetings to grand celebrations, our versatile event spaces 
                  are equipped with state-of-the-art technology and supported by our experienced 
                  events team.
                </p>
              </div>
            </AnimatedSection>

            <div className="space-y-8">
              {halls.map((hall, i) => (
                <AnimatedSection key={hall.name}>
                  <div className="bg-gray-50 rounded-2xl overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      <img src={hall.image} alt={hall.name} className="w-full h-64 lg:h-auto object-cover" />
                      <div className="p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{hall.name}</h3>
                        <p className="text-2xl font-bold text-[#0c4a6e] mb-4">{hall.price}</p>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="bg-white rounded-xl p-3">
                            <p className="text-sm text-gray-500">Capacity</p>
                            <p className="font-semibold">{hall.capacity} guests</p>
                          </div>
                          <div className="bg-white rounded-xl p-3">
                            <p className="text-sm text-gray-500">Area</p>
                            <p className="font-semibold">{hall.size}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {hall.features.map((f) => (
                            <span key={f} className="bg-white px-3 py-1 rounded-full text-sm text-gray-600 border border-gray-200">{f}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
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
