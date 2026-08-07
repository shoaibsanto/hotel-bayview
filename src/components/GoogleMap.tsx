"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function GoogleMap() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-amber-600 text-sm tracking-widest uppercase font-medium">
            Find Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-3">
            Our Location
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: MapPin,
                label: "Address",
                value: "Kolatoli Beach Road, Cox's Bazar 4310, Bangladesh",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+880 123 456 7890",
              },
              {
                icon: Mail,
                label: "Email",
                value: "info@hotelbayview.com",
              },
              {
                icon: Clock,
                label: "Front Desk",
                value: "Open 24 hours",
              },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="size-10 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                  <Icon className="size-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-sm text-gray-500">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-xl overflow-hidden shadow-lg h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.123456789!2d91.97!3d21.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDI1JzEyLjAiTiA5McKwNTgnMTIuMCJF!5e0!3m2!1sen!2sbd!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BayView Resort Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
