"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import BookingCTA from "@/components/BookingCTA";

const poolFeatures = [
  { title: "Infinity Edge", description: "Seamless edge merging with the ocean horizon" },
  { title: "Kids Pool", description: "Safe, shallow pool designed for children" },
  { title: "Jacuzzi", description: "Warm hydrotherapy jets for relaxation" },
  { title: "Pool Bar", description: "Refreshing drinks and light bites" },
  { title: "Sun Loungers", description: "Comfortable lounging with ocean views" },
  { title: "Towel Service", description: "Fresh towels provided throughout the day" },
];

export default function PoolPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Swimming Pool" subtitle="Dive into luxury with our stunning infinity pool" />
        
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-gray-900">
                    Where the <span className="text-[#0c4a6e]">Pool</span> Meets the Ocean
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Our breathtaking infinity pool appears to merge seamlessly with the Bay of Bengal, 
                    creating an unparalleled swimming experience. Spanning 25 meters, the pool features 
                    a stunning infinity edge that frames panoramic ocean views.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Whether you want to swim laps, relax in the jacuzzi, or simply lounge with a 
                    tropical cocktail, our pool area offers the perfect escape. Our attentive pool 
                    service team ensures your every need is met.
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-[#0c4a6e]">25m</p>
                      <p className="text-sm text-gray-500">Pool Length</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-[#0c4a6e]">1.2m</p>
                      <p className="text-sm text-gray-500">Min Depth</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl">
                      <p className="text-2xl font-bold text-[#0c4a6e]">28°C</p>
                      <p className="text-sm text-gray-500">Temperature</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection>
                <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&h=350&fit=crop" alt="Infinity pool" className="rounded-2xl shadow-lg col-span-2" />
                  <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=300&h=250&fit=crop" alt="Pool lounge" className="rounded-2xl shadow-lg" />
                  <img src="https://images.unsplash.com/photo-1572331165267-854da2b021b1?w=300&h=250&fit=crop" alt="Pool bar" className="rounded-2xl shadow-lg" />
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Pool Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {poolFeatures.map((feature) => (
                <div key={feature.title} className="bg-white rounded-2xl p-6 shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pool Rules */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Pool Hours & Guidelines</h2>
            <div className="bg-gray-50 rounded-2xl p-8 space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-medium text-gray-900">Pool Hours</span>
                <span className="text-gray-600">6:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-medium text-gray-900">Jacuzzi Hours</span>
                <span className="text-gray-600">8:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="font-medium text-gray-900">Pool Bar</span>
                <span className="text-gray-600">10:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="font-medium text-gray-900">Towel Service</span>
                <span className="text-gray-600">All Day</span>
              </div>
            </div>
          </div>
        </section>

        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}
