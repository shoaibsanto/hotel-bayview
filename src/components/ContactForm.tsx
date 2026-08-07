"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send, Loader2, User, Mail, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import AnimatedSection from "@/components/AnimatedSection";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Message Sent!", {
          description:
            "Thank you for reaching out. We'll get back to you within 24 hours.",
        });
        reset();
      } else {
        throw new Error("Contact form failed");
      }
    } catch {
      toast.error("Failed to Send", {
        description:
          "Something went wrong. Please try again or email us directly at info@bayviewresort.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedSection>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="contact-name" className="flex items-center gap-2">
              <User className="h-4 w-4 text-[#0c4a6e]/60" />
              Full Name *
            </Label>
            <Input
              id="contact-name"
              placeholder="Your full name"
              {...register("name")}
              className="border-gray-200"
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="contact-email" className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#0c4a6e]/60" />
              Email Address *
            </Label>
            <Input
              id="contact-email"
              type="email"
              placeholder="your@email.com"
              {...register("email")}
              className="border-gray-200"
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="contact-phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#0c4a6e]/60" />
              Phone Number *
            </Label>
            <Input
              id="contact-phone"
              type="tel"
              placeholder="+880 1234 567890"
              {...register("phone")}
              className="border-gray-200"
            />
            {errors.phone && (
              <p className="text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label
              htmlFor="contact-subject"
              className="flex items-center gap-2"
            >
              <MessageSquare className="h-4 w-4 text-[#0c4a6e]/60" />
              Subject *
            </Label>
            <Input
              id="contact-subject"
              placeholder="How can we help?"
              {...register("subject")}
              className="border-gray-200"
            />
            {errors.subject && (
              <p className="text-xs text-red-500">{errors.subject.message}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="contact-message">Message *</Label>
          <Textarea
            id="contact-message"
            placeholder="Tell us more about your inquiry, event, or request..."
            rows={6}
            {...register("message")}
            className="border-gray-200"
          />
          {errors.message && (
            <p className="text-xs text-red-500">{errors.message.message}</p>
          )}
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400">
            We typically respond within 24 hours.
          </p>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#0c4a6e] px-8 py-6 text-base font-semibold text-white hover:bg-[#0c4a6e]/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </div>
      </form>
    </AnimatedSection>
  );
}
