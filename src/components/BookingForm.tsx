"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CalendarDays, Loader2, Users, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import AnimatedSection from "@/components/AnimatedSection";

const bookingSchema = z.object({
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  roomType: z.string().min(1, "Please select a room type"),
  guests: z
    .number({ error: "Number of guests is required" })
    .min(1, "At least 1 guest")
    .max(10, "Maximum 10 guests"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  nationality: z.string().min(2, "Nationality is required"),
  specialRequests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const roomTypes = [
  { value: "standard", label: "Standard Room — ৳6,500/night" },
  { value: "deluxe", label: "Deluxe Room — ৳9,500/night" },
  { value: "ocean-suite", label: "Ocean View Suite — ৳12,500/night" },
  { value: "beachfront-villa", label: "Beachfront Villa — ৳22,000/night" },
  { value: "royal-penthouse", label: "Royal Penthouse — ৳35,000/night" },
];

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: 2,
      specialRequests: "",
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Booking Request Submitted!", {
          description:
            "We'll confirm your reservation within 24 hours. Check your email for details.",
        });
      } else {
        throw new Error("Booking failed");
      }
    } catch {
      toast.error("Submission Failed", {
        description:
          "Something went wrong. Please try again or call us at +880 341 64567.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

  return (
    <AnimatedSection>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Reservation Details */}
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-heading text-lg font-semibold text-[#0c4a6e]">
            <CalendarDays className="h-5 w-5 text-[#d4a574]" />
            Reservation Details
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Check-in */}
            <div className="space-y-2">
              <Label htmlFor="checkIn">Check-in Date *</Label>
              <Input
                id="checkIn"
                type="date"
                min={today}
                {...register("checkIn")}
                className="border-gray-200"
              />
              {errors.checkIn && (
                <p className="text-xs text-red-500">
                  {errors.checkIn.message}
                </p>
              )}
            </div>

            {/* Check-out */}
            <div className="space-y-2">
              <Label htmlFor="checkOut">Check-out Date *</Label>
              <Input
                id="checkOut"
                type="date"
                min={today}
                {...register("checkOut")}
                className="border-gray-200"
              />
              {errors.checkOut && (
                <p className="text-xs text-red-500">
                  {errors.checkOut.message}
                </p>
              )}
            </div>

            {/* Room Type */}
            <div className="space-y-2">
              <Label>Room Type *</Label>
              <Select
                value={selectedRoom}
                onValueChange={(val) => {
                  if (val) {
                    setSelectedRoom(val);
                    setValue("roomType", val, { shouldValidate: true });
                  }
                }}
              >
                <SelectTrigger className="w-full border-gray-200">
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  {roomTypes.map((room) => (
                    <SelectItem key={room.value} value={room.value}>
                      {room.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.roomType && (
                <p className="text-xs text-red-500">
                  {errors.roomType.message}
                </p>
              )}
            </div>

            {/* Guests */}
            <div className="space-y-2">
              <Label htmlFor="guests">Number of Guests *</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                max={10}
                {...register("guests", { valueAsNumber: true })}
                className="border-gray-200"
              />
              {errors.guests && (
                <p className="text-xs text-red-500">
                  {errors.guests.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div>
          <h3 className="mb-6 flex items-center gap-2 font-heading text-lg font-semibold text-[#0c4a6e]">
            <Users className="h-5 w-5 text-[#d4a574]" />
            Personal Information
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="John Smith"
                {...register("name")}
                className="border-gray-200"
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                {...register("email")}
                className="border-gray-200"
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+880 1234 567890"
                {...register("phone")}
                className="border-gray-200"
              />
              {errors.phone && (
                <p className="text-xs text-red-500">{errors.phone.message}</p>
              )}
            </div>

            {/* Nationality */}
            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality *</Label>
              <Input
                id="nationality"
                placeholder="Bangladesh"
                {...register("nationality")}
                className="border-gray-200"
              />
              {errors.nationality && (
                <p className="text-xs text-red-500">
                  {errors.nationality.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Special Requests */}
        <div className="space-y-2">
          <Label htmlFor="specialRequests">Special Requests</Label>
          <Textarea
            id="specialRequests"
            placeholder="Any special requirements? Dietary needs, accessibility requirements, celebrations, etc."
            rows={4}
            {...register("specialRequests")}
            className="border-gray-200"
          />
        </div>

        {/* Submit */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-gray-400">
            By submitting, you agree to our Terms of Service and Privacy Policy.
          </p>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#0c4a6e] px-8 py-6 text-base font-semibold text-white hover:bg-[#0c4a6e]/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Booking Request
              </>
            )}
          </Button>
        </div>
      </form>
    </AnimatedSection>
  );
}
