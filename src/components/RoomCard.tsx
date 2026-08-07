import Link from "next/link";
import { Bed, Users, Maximize, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RoomCardProps {
  id: number;
  name: string;
  slug: string;
  price: number;
  currency?: string;
  image: string;
  bedType: string;
  maxGuests: number;
  size: string;
  rating?: number;
  features?: string[];
}

export default function RoomCard({
  id,
  name,
  slug,
  price,
  currency = "BDT",
  image,
  bedType,
  maxGuests,
  size,
  rating = 5,
  features = [],
}: RoomCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {/* Rating Badge */}
        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-[#d4a574] text-[#d4a574]" />
          <span className="text-xs font-semibold text-gray-700">{rating}.0</span>
        </div>
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-xl font-bold text-[#0c4a6e]">
          {name}
        </h3>

        {/* Room Details */}
        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Bed className="h-4 w-4 text-[#0c4a6e]/60" />
            {bedType}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-[#0c4a6e]/60" />
            {maxGuests} Guests
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="h-4 w-4 text-[#0c4a6e]/60" />
            {size}
          </span>
        </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {features.map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-[#0c4a6e]"
              >
                {feature}
              </span>
            ))}
          </div>
        )}

        {/* Price and Actions */}
        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
          <div>
            <span className="text-2xl font-bold text-[#0c4a6e]">
              ৳{price.toLocaleString()}
            </span>
            <span className="text-sm text-gray-400"> /night</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-[#0c4a6e]/20 text-[#0c4a6e] hover:bg-[#0c4a6e] hover:text-white">
              <Link href={`/rooms/${slug}`}>View Details</Link>
            </Button>
            <Button size="sm" className="bg-[#d4a574] text-white hover:bg-[#c49564]">
              <Link href={`/booking?room=${slug}`}>Book Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
