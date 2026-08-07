import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import AnimatedSection from "@/components/AnimatedSection";

export default function RestaurantPreview() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Side */}
          <AnimatedSection direction="left">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="BayView Fine Dining Restaurant"
                className="h-[500px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c4a6e]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 text-[#d4a574]">
                  <UtensilsCrossed className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    Fine Dining
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Content Side */}
          <AnimatedSection direction="right">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="h-px w-8 bg-[#d4a574]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4a574]">
                  Our Restaurant
                </span>
              </div>

              <h2 className="font-heading text-3xl font-bold text-[#0c4a6e] sm:text-4xl">
                A Culinary Journey Awaits
              </h2>

              <p className="text-base leading-relaxed text-gray-600">
                Our award-winning restaurant, <strong>The Wave</strong>,
                celebrates the rich flavors of Bangladesh alongside
                international cuisine. Our executive chef crafts each dish using
                the freshest local ingredients, from succulent seafood caught
                daily from the Bay of Bengal to exotic spices from the
                Chittagong Hill Tracts.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#0c4a6e]/5 p-4 text-center">
                  <div className="font-heading text-2xl font-bold text-[#0c4a6e]">
                    200+
                  </div>
                  <div className="mt-1 text-sm text-gray-500">
                    Menu Items
                  </div>
                </div>
                <div className="rounded-xl bg-[#0c4a6e]/5 p-4 text-center">
                  <div className="font-heading text-2xl font-bold text-[#0c4a6e]">
                    15
                  </div>
                  <div className="mt-1 text-sm text-gray-500">
                    World Cuisines
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4a574]" />
                  Multi-cuisine buffet &amp; à la carte dining
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4a574]" />
                  Beachfront dining under the stars
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4a574]" />
                  Private dining experiences available
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4a574]" />
                  Oceanfront bar &amp; lounge
                </li>
              </ul>

              <Link
                href="/restaurant"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0c4a6e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0c4a6e]/90"
              >
                View Full Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
