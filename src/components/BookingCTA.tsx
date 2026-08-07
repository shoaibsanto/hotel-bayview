"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BookingCTA() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&h=800&fit=crop"
          alt="Book your stay at BayView Resort"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-amber-900/80" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            Ready for an Unforgettable Stay?
          </h2>
          <p className="text-amber-100 text-lg mb-10 max-w-2xl mx-auto">
            Book your luxury escape at BayView Resort today and experience the
            magic of Cox&apos;s Bazar like never before.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              render={<Link href="/booking" />}
              size="lg"
              className="bg-white text-amber-900 hover:bg-amber-50 border-white px-10 text-base font-semibold"
            >
              Book Now
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 text-base"
            >
              <Phone className="size-4 mr-2" />
              Call Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
