import Link from "next/link";
import { Percent, Clock, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";

const offers = [
  {
    id: 1,
    title: "Honeymoon Special",
    discount: "25% OFF",
    description:
      "Celebrate love with our exclusive honeymoon package including candlelight dinner, couples spa, and room upgrade.",
    originalPrice: "৳15,000",
    offerPrice: "৳11,250",
    validUntil: "Dec 31, 2026",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
    tag: "Most Popular",
    tagColor: "bg-[#d4a574]",
  },
  {
    id: 2,
    title: "Early Bird Discount",
    discount: "20% OFF",
    description:
      "Book 30 days in advance and enjoy significant savings on any room category. Includes complimentary breakfast.",
    originalPrice: "৳12,000",
    offerPrice: "৳9,600",
    validUntil: "Mar 31, 2027",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    tag: "Limited Time",
    tagColor: "bg-emerald-600",
  },
  {
    id: 3,
    title: "Family Getaway",
    discount: "30% OFF",
    description:
      "The perfect family escape! Includes connecting rooms, kids stay free, and access to our kids' club activities.",
    originalPrice: "৳20,000",
    offerPrice: "৳14,000",
    validUntil: "Jun 30, 2027",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
    tag: "Best Value",
    tagColor: "bg-blue-600",
  },
];

export default function SpecialOffers() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            title="Special Offers & Packages"
            subtitle="Take advantage of our exclusive deals and make your luxury getaway even more memorable."
          />
        </AnimatedSection>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, index) => (
            <AnimatedSection key={offer.id} delay={index * 0.15}>
              <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Discount Badge */}
                  <div className="absolute left-4 top-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#d4a574] text-center shadow-lg">
                    <span className="text-xs font-bold leading-tight text-white">
                      {offer.discount}
                    </span>
                  </div>
                  {/* Tag */}
                  <span
                    className={`absolute right-4 top-4 rounded-full ${offer.tagColor} px-3 py-1 text-xs font-semibold text-white`}
                  >
                    {offer.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-[#0c4a6e]">
                    {offer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">
                    {offer.description}
                  </p>

                  {/* Price */}
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-xl font-bold text-[#0c4a6e]">
                      {offer.offerPrice}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      {offer.originalPrice}
                    </span>
                    <span className="text-xs text-gray-400">/night</span>
                  </div>

                  {/* Validity */}
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="h-3.5 w-3.5" />
                    Valid until {offer.validUntil}
                  </div>

                  {/* CTA */}
                  <Link
                    href="/booking"
                    className="mt-6 block w-full rounded-lg bg-[#0c4a6e] py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0c4a6e]/90"
                  >
                    Book This Offer
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
