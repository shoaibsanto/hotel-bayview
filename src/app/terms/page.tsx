import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AnimatedSection from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "BayView Resort's terms and conditions. Read about our booking policies, guest responsibilities, and resort guidelines.",
  openGraph: {
    title: "Terms & Conditions | BayView Luxury Resort",
    description: "Read the terms and conditions for booking and staying at BayView Resort.",
  },
};

const sections = [
  {
    title: "1. Booking Terms",
    content: `1.1. All reservations are subject to availability and confirmation by BayView Luxury Resort.

1.2. A 50% advance deposit is required to confirm your reservation. The remaining balance is due upon check-in.

1.3. You must be at least 18 years of age to make a reservation. Valid government-issued photo identification is required at check-in.

1.4. Reservations are confirmed only upon receipt of the deposit and written confirmation from the resort.

1.5. Group bookings (10+ rooms) require a separate agreement and are subject to different terms and conditions.`,
  },
  {
    title: "2. Cancellation Policy",
    content: `2.1. Cancellations made 48 hours or more before the scheduled check-in date will receive a full refund of the deposit.

2.2. Cancellations made between 24 and 48 hours before check-in will be charged 50% of the total booking amount.

2.3. Cancellations made less than 24 hours before check-in, or no-shows, will be charged the full booking amount.

2.4. Refunds will be processed within 5-7 business days to the original payment method.

2.5. During peak seasons and special events, a different cancellation policy may apply as specified at the time of booking.`,
  },
  {
    title: "3. Check-in & Check-out",
    content: `3.1. Standard check-in time is 2:00 PM and check-out time is 12:00 PM.

3.2. Early check-in is available upon request and subject to room availability. An additional fee of $20 may apply.

3.3. Late check-out until 4:00 PM is available for an additional fee of $30. Extensions beyond 4:00 PM will be charged at 50% of the nightly rate.

3.4. Luggage storage is available complimentary on the day of check-in and check-out.`,
  },
  {
    title: "4. Guest Responsibilities",
    content: `4.1. Guests are responsible for their personal belongings and valuables. The resort is not liable for loss or theft of personal items.

4.2. Room safes are provided in all rooms for securing valuables.

4.3. Guests must comply with all resort rules and regulations, including noise policies (quiet hours: 10 PM - 7 AM).

4.4. Smoking is prohibited in all indoor areas. Designated smoking areas are available throughout the property.

4.5. Guests are liable for any damage to resort property caused by themselves or their party.`,
  },
  {
    title: "5. Payment Terms",
    content: `5.1. We accept Visa, MasterCard, American Express, and JCB credit cards.

5.2. Debit cards, bank transfers, and cash (BDT and USD) are also accepted.

5.3. All rates are quoted in USD. Local currency conversion rates are applied at the time of payment.

5.4. Resort fees and applicable taxes are included in the quoted rates unless otherwise stated.

5.5. Additional charges (minibar, spa services, room service) will be settled upon check-out.`,
  },
  {
    title: "6. Resort Policies",
    content: `6.1. Maximum occupancy per room is as specified in the room description. Additional guests require prior arrangement.

6.2. Pets are not permitted on the resort premises, except for service animals with proper documentation.

6.3. The resort reserves the right to refuse service to any guest who violates resort policies or engages in disruptive behavior.

6.4. Events, parties, and gatherings require prior approval from resort management.

6.5. Drone photography is not permitted on the resort premises without written authorization.`,
  },
  {
    title: "7. Liability & Insurance",
    content: `7.1. BayView Luxury Resort carries comprehensive insurance for property and guest safety.

7.2. The resort is not liable for injuries resulting from the misuse of facilities or equipment.

7.3. Water activities and adventure sports are undertaken at the guest's own risk. Safety briefings and equipment are provided.

7.4. Force majeure events (natural disasters, pandemics, government actions) may affect bookings. In such cases, alternative arrangements or credits will be offered.`,
  },
  {
    title: "8. Amendments",
    content: `8.1. BayView Luxury Resort reserves the right to amend these terms and conditions at any time.

8.2. Guests will be subject to the terms and conditions in effect at the time of their booking.

8.3. Any changes to confirmed bookings must be communicated in writing and are subject to availability.`,
  },
  {
    title: "9. Governing Law",
    content: `9.1. These terms and conditions are governed by the laws of Bangladesh.

9.2. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Cox's Bazar, Bangladesh.

9.3. Both parties agree to attempt to resolve any dispute through good-faith negotiation before pursuing legal remedies.`,
  },
  {
    title: "10. Contact Information",
    content: `For any questions regarding these Terms & Conditions, please contact:

BayView Luxury Resort
Kolatoli Beach Road, Cox's Bazar 4310, Bangladesh
Email: legal@hotelbayview.com
Phone: +880 123 456 7890`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before booking"
        imageUrl="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=600&fit=crop"
      />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <p className="text-sm text-gray-500 mb-8">
              Last Updated: January 1, 2026
            </p>
            <div className="text-gray-600 leading-relaxed mb-8">
              <p>
                Welcome to BayView Luxury Resort. By making a reservation or
                using our services, you agree to comply with and be bound by
                the following terms and conditions. Please read them carefully
                before completing your booking.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-10">
            {sections.map((section, index) => (
              <AnimatedSection key={section.title} delay={index * 0.05}>
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                  {section.title}
                </h2>
                <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
