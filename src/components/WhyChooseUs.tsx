import Link from "next/link";
import {
  Shield,
  MapPin,
  Crown,
  Users,
  BadgeCheck,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";

const reasons = [
  {
    icon: Shield,
    title: "24/7 Concierge Service",
    description:
      "Our dedicated concierge team is available around the clock to cater to your every need, from dining reservations to local excursions.",
  },
  {
    icon: MapPin,
    title: "Prime Location",
    description:
      "Nestled on the world's longest natural sandy beach, with stunning views of the Bay of Bengal and easy access to local attractions.",
  },
  {
    icon: Crown,
    title: "Luxury Amenities",
    description:
      "From our infinity pool and world-class spa to fine dining restaurants and modern fitness center — every detail is crafted for indulgence.",
  },
  {
    icon: Users,
    title: "Expert & Caring Staff",
    description:
      "Our internationally trained staff delivers warm Bangladeshi hospitality with meticulous attention to every guest's comfort.",
  },
  {
    icon: BadgeCheck,
    title: "Best Price Guarantee",
    description:
      "We guarantee the best rates when you book directly with us. Found a lower price? We'll match it and add a complimentary upgrade.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Side */}
          <AnimatedSection direction="left">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                alt="BayView Luxury Resort"
                className="rounded-2xl object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 rounded-xl bg-[#d4a574] p-6 text-white shadow-lg sm:-bottom-8 sm:-right-8">
                <div className="font-heading text-3xl font-bold">10+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </AnimatedSection>

          {/* Content Side */}
          <div>
            <AnimatedSection direction="right">
              <SectionHeading
                title="Why Choose BayView?"
                subtitle="We don't just offer rooms — we create unforgettable experiences that keep our guests coming back."
                className="text-left"
              />
            </AnimatedSection>

            <div className="space-y-6">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <AnimatedSection
                    key={reason.title}
                    direction="right"
                    delay={0.1 * index}
                  >
                    <div className="group flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0c4a6e]/5 transition-colors group-hover:bg-[#d4a574]/10">
                        <Icon className="h-6 w-6 text-[#0c4a6e] transition-colors group-hover:text-[#d4a574]" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-[#0c4a6e]">
                          {reason.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-gray-500">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
