"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "London, UK",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=1",
    text: "An absolutely breathtaking experience! The ocean view from our suite was unforgettable, and the staff went above and beyond to make our honeymoon perfect. The beachfront dining at sunset was pure magic.",
  },
  {
    id: 2,
    name: "Rajesh Patel",
    location: "Mumbai, India",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=3",
    text: "BayView Resort is world-class in every aspect. The spa treatments were heavenly, the food was exquisite, and the infinity pool overlooking the ocean is simply stunning. We've already booked our return visit.",
  },
  {
    id: 3,
    name: "Aiko Tanaka",
    location: "Tokyo, Japan",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=5",
    text: "The perfect blend of Bangladeshi hospitality and international luxury. Every detail was thoughtfully curated. The beach villa with its private pool was worth every penny. Highly recommend for a luxurious getaway.",
  },
  {
    id: 4,
    name: "Ahmed Al-Rashid",
    location: "Dubai, UAE",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?img=7",
    text: "Having stayed at many luxury resorts worldwide, BayView truly stands out. The personalized service, the pristine beach, and the attention to detail in every aspect of our stay was remarkable.",
  },
];

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section className="relative overflow-hidden bg-[#0c4a6e] py-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="What Our Guests Say"
            subtitle="Real experiences from guests who have enjoyed the BayView difference."
            light
          />
        </AnimatedSection>

        {/* Testimonials Carousel */}
        <AnimatedSection delay={0.2}>
          <div className="relative mx-auto max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl bg-white/10 p-8 backdrop-blur-sm sm:p-12"
              >
                <Quote className="mb-6 h-10 w-10 text-[#d4a574]" />
                <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    className="h-14 w-14 rounded-full border-2 border-[#d4a574] object-cover"
                  />
                  <div>
                    <h4 className="font-heading font-semibold text-white">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-sm text-white/50">
                      {testimonials[current].location}
                    </p>
                    <div className="mt-1 flex gap-0.5">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[#d4a574] text-[#d4a574]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-[#d4a574] hover:text-[#d4a574]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === current
                        ? "w-8 bg-[#d4a574]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-colors hover:border-[#d4a574] hover:text-[#d4a574]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
