"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import { Search } from "lucide-react";
import { FaqJsonLd } from "@/components/JsonLd";

const faqs = [
  { question: "What are the check-in and check-out times?", answer: "Check-in is at 2:00 PM and check-out is at 12:00 PM (noon). Early check-in and late check-out are available upon request, subject to availability." },
  { question: "Do you offer airport transfers?", answer: "Yes, we offer complimentary airport transfers for guests staying 3 nights or more. For shorter stays, airport transfers can be arranged for an additional fee. Please contact our concierge team to arrange your pickup." },
  { question: "Is breakfast included in the room rate?", answer: "Breakfast is included in select room rates. Please check your booking details or contact our reservations team for specific package inclusions. Our breakfast buffet features both local and international cuisine." },
  { question: "Do you have parking facilities?", answer: "Yes, we offer free valet parking for all hotel guests. Our secure parking area accommodates both cars and SUVs. Motorcycles can also be accommodated." },
  { question: "What is your cancellation policy?", answer: "We offer free cancellation up to 48 hours before your scheduled check-in. Cancellations within 48 hours will incur a charge equivalent to one night's stay. No-shows will be charged the full booking amount." },
  { question: "Do you accommodate dietary restrictions?", answer: "Absolutely! Our restaurant can accommodate vegetarian, vegan, halal, gluten-free, and other dietary requirements. Please inform us at the time of booking or speak with your server at the restaurant." },
  { question: "Is the hotel suitable for children?", answer: "Yes, BayView is very family-friendly. We offer a Kids Zone with supervised activities, children's pool, family suites, and babysitting services upon request." },
  { question: "Do you offer group or corporate booking discounts?", answer: "Yes, we offer special rates for corporate bookings, group travel, and wedding parties. Please contact our events team at events@bayview.com for customized packages." },
  { question: "What activities are available nearby?", answer: "Cox's Bazar offers numerous attractions including the world's longest natural beach, Himchari National Park, Inani Beach, Maheshkhali Island, and local seafood markets. Our concierge can arrange guided tours." },
  { question: "Do you have a currency exchange service?", answer: "Yes, our reception offers currency exchange services during business hours. We also accept all major international credit cards and have ATMs available on the property." },
  { question: "Is Wi-Fi available and is it free?", answer: "Yes, complimentary high-speed Wi-Fi is available throughout the property including all rooms, restaurants, pool area, and public spaces." },
  { question: "Can I request a room with an ocean view?", answer: "Ocean view rooms are available at a premium. Please specify your preference when booking and we will do our best to accommodate. We recommend booking in advance during peak season." },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <FaqJsonLd items={faqs} />
      <Navbar />
      <main className="flex-1">
        <PageHero title="Frequently Asked Questions" subtitle="Find answers to common questions about BayView Resort" />
        
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            {/* Search */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0c4a6e] focus:border-transparent"
              />
            </div>

            {/* FAQs */}
            <div className="space-y-3">
              {filtered.map((faq, i) => (
                <AnimatedSection key={i}>
                  <div className="border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                      <span className="text-2xl text-gray-400 shrink-0">
                        {openIndex === i ? "−" : "+"}
                      </span>
                    </button>
                    {openIndex === i && (
                      <div className="px-6 pb-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                No questions found matching &quot;{searchQuery}&quot;
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
