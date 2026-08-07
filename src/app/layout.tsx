import type { Metadata } from "next";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "BayView Luxury Resort | Cox's Bazar, Bangladesh",
    template: "%s | BayView Luxury Resort",
  },
  description:
    "Experience world-class luxury at BayView Resort, Cox's Bazar. Premium beachfront accommodations, fine dining, spa, and unforgettable ocean views on the world's longest natural sea beach.",
  keywords: [
    "luxury hotel Cox's Bazar",
    "beach resort Bangladesh",
    "5-star hotel Cox's Bazar",
    "BayView Resort",
    "ocean view hotel",
    "beachfront accommodation",
    "Cox's Bazar hotel booking",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bayview-resort.vercel.app",
    siteName: "BayView Luxury Resort",
    title: "BayView Luxury Resort | Cox's Bazar",
    description:
      "Experience world-class luxury at BayView Resort, Cox's Bazar. Premium beachfront accommodations and unforgettable ocean views.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "BayView Luxury Resort - Cox's Bazar Beach",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BayView Luxury Resort | Cox's Bazar",
    description:
      "Experience world-class luxury at BayView Resort, Cox's Bazar.",
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=630&fit=crop",
    ],
  },
  metadataBase: new URL("https://bayview-resort.vercel.app"),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#f8f9fa]">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
