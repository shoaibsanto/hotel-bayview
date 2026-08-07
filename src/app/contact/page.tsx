"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+880 1XXX-XXXXXX", href: "tel:+8801XXXXXXXXX" },
  { icon: Mail, label: "Email", value: "info@bayview.com", href: "mailto:info@bayview.com" },
  { icon: MapPin, label: "Address", value: "Laboni Beach, Cox's Bazar, Bangladesh", href: null },
  { icon: Clock, label: "Reception", value: "24/7", href: null },
];

const socialLinks = [
  { name: "Facebook", url: "#" },
  { name: "Instagram", url: "#" },
  { name: "Twitter", url: "#" },
  { name: "YouTube", url: "#" },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageHero title="Contact Us" subtitle="We'd love to hear from you" />
        
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info + Form */}
              <div className="space-y-8">
                <AnimatedSection>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>
                    <p className="text-gray-600">
                      Whether you have a question about our rooms, need help planning an event, 
                      or simply want to say hello, our team is ready to assist you.
                    </p>
                  </div>
                </AnimatedSection>

                {/* Contact Cards */}
                <AnimatedSection>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {contactInfo.map((item) => (
                      <div key={item.label} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="w-10 h-10 rounded-xl bg-[#0c4a6e] text-white flex items-center justify-center shrink-0">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">{item.label}</p>
                          {item.href ? (
                            <a href={item.href} className="font-medium text-gray-900 hover:text-[#0c4a6e]">{item.value}</a>
                          ) : (
                            <p className="font-medium text-gray-900">{item.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </AnimatedSection>

                {/* Social Links */}
                <AnimatedSection>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Follow Us</h3>
                    <div className="flex gap-3">
                      {socialLinks.map((link) => (
                        <a key={link.name} href={link.url} className="bg-gray-100 hover:bg-[#0c4a6e] hover:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                          {link.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>

                {/* Contact Form */}
                <AnimatedSection>
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Send Us a Message</h3>
                    <ContactForm />
                  </div>
                </AnimatedSection>
              </div>

              {/* Map */}
              <AnimatedSection>
                <div className="space-y-6">
                  <GoogleMap />
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Business Hours</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Reception</span>
                        <span className="font-medium">24/7</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Restaurant</span>
                        <span className="font-medium">6:30 AM - 11:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Spa</span>
                        <span className="font-medium">9:00 AM - 9:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Pool</span>
                        <span className="font-medium">6:00 AM - 9:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
