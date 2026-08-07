"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Book Your Stay" subtitle="Reserve your luxury escape at BayView Resort" />
        
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-gray-50 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Reservation Details</h2>
                  <BookingForm />
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Booking Information</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p>Check-in time: 2:00 PM</p>
                    <p>Check-out time: 12:00 PM</p>
                    <p>Early check-in subject to availability</p>
                    <p>Free cancellation up to 48 hours before check-in</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Payment Policy</h3>
                  <div className="space-y-3 text-sm text-gray-600">
                    <p>We accept all major credit cards</p>
                    <p>20% deposit required at booking</p>
                    <p>Full payment at check-in</p>
                    <p>Local currency (BDT) preferred</p>
                  </div>
                </div>
                <div className="bg-[#0c4a6e] rounded-2xl p-6 text-white">
                  <h3 className="font-semibold mb-2">Need Help?</h3>
                  <p className="text-sm text-white/80 mb-3">Our reservation team is available 24/7.</p>
                  <p className="font-semibold">+880 1XXX-XXXXXX</p>
                  <p className="text-sm">info@bayview.com</p>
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
