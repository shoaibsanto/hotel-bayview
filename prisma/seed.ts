import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./prisma/dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding BayView Luxury Resort database...\n");

  const hashedPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.admin.upsert({
    where: { email: "admin@bayview.com" },
    update: {},
    create: {
      email: "admin@bayview.com",
      password: hashedPassword,
      name: "BayView Admin",
      role: "admin",
    },
  });
  console.log(`✅ Admin: ${admin.email}`);

  const rooms = [
    {
      name: "Ocean View Suite",
      slug: "ocean-view-suite",
      description:
        "Experience breathtaking panoramic views of the Bay of Bengal from our premium Ocean View Suite. Floor-to-ceiling windows, a private balcony, king-size bed with premium linens, and a marble bathroom with deep soaking tub and rain shower.",
      price: 25000,
      maxGuests: 3,
      bedType: "King Bed",
      facilities:
        "Ocean View,Balcony,Air Conditioning,Mini Bar,Smart TV,Wi-Fi,Room Service,In-Room Safe,Tea/Coffee Maker",
      isAvailable: true,
    },
    {
      name: "Beach Front Deluxe",
      slug: "beach-front-deluxe",
      description:
        "Step directly onto the golden sands of Laboni Beach. Modern comfort with coastal charm, warm wood accents, local artwork, private terrace, queen-size bed with Egyptian cotton sheets.",
      price: 18000,
      maxGuests: 2,
      bedType: "Queen Bed",
      facilities:
        "Beach Access,Terrace,Air Conditioning,Mini Bar,Smart TV,Wi-Fi,Room Service,In-Room Safe,Tea/Coffee Maker",
      isAvailable: true,
    },
    {
      name: "Royal Penthouse",
      slug: "royal-penthouse",
      description:
        "The crown jewel of BayView. Over 1,200 sq ft with panoramic wraparound terrace, 360-degree ocean views, private jacuzzi, fully equipped kitchenette, and complimentary butler service.",
      price: 45000,
      maxGuests: 4,
      bedType: "King Bed",
      facilities:
        "Panoramic View,Private Jacuzzi,Wraparound Terrace,Butler Service,Air Conditioning,Mini Bar,Smart TV,Wi-Fi,Kitchenette",
      isAvailable: true,
    },
    {
      name: "Garden Villa",
      slug: "garden-villa",
      description:
        "Nestled amidst lush tropical gardens. Standalone villa with private garden courtyard, outdoor shower, twin beds convertible to king, stone bathtub, and traditional Bangladeshi décor.",
      price: 20000,
      maxGuests: 3,
      bedType: "Twin Beds",
      facilities:
        "Private Garden,Outdoor Shower,Air Conditioning,Mini Bar,Smart TV,Wi-Fi,Room Service,In-Room Safe,Stone Bathtub",
      isAvailable: true,
    },
    {
      name: "Premium Twin Room",
      slug: "premium-twin",
      description:
        "Stylish and comfortable. Two plush twin beds, modern workspace, rainfall shower, natural light through large windows overlooking resort gardens.",
      price: 15000,
      maxGuests: 2,
      bedType: "Twin Beds",
      facilities:
        "Garden View,Workspace,Air Conditioning,Mini Bar,Smart TV,Wi-Fi,Room Service,In-Room Safe,Rainfall Shower",
      isAvailable: true,
    },
    {
      name: "Family Suite",
      slug: "family-suite",
      description:
        "Spacious suite designed for families. King bed plus twin beds, separate living area, child-friendly amenities, kitchenette, and connecting rooms available.",
      price: 30000,
      maxGuests: 5,
      bedType: "King + Twin",
      facilities:
        "Family Friendly,Kitchenette,Living Area,Air Conditioning,Mini Bar,Smart TV,Wi-Fi,Room Service,Connecting Rooms,Kids Amenities",
      isAvailable: true,
    },
  ];

  for (const room of rooms) {
    await prisma.room.upsert({
      where: { slug: room.slug },
      update: {},
      create: room,
    });
  }
  console.log(`✅ ${rooms.length} rooms created`);

  const customers = [
    { name: "Rahim Uddin", email: "rahim@email.com", phone: "+8801712345678", nationality: "Bangladeshi" },
    { name: "Sarah Johnson", email: "sarah@email.com", phone: "+14155551234", nationality: "American" },
    { name: "Tanaka Yuki", email: "tanaka@email.com", phone: "+81901234567", nationality: "Japanese" },
  ];

  const customerRecords = [];
  for (const c of customers) {
    const existing = await prisma.customer.findUnique({ where: { email: c.email } });
    if (existing) {
      customerRecords.push(existing);
    } else {
      const created = await prisma.customer.create({ data: c });
      customerRecords.push(created);
    }
  }
  console.log(`✅ ${customerRecords.length} customers created`);

  const bookingData = [
    {
      bookingId: "BV-DEMO01",
      checkIn: new Date("2026-08-15"),
      checkOut: new Date("2026-08-18"),
      guests: 2,
      roomType: "ocean-view-suite",
      name: "Rahim Uddin",
      email: "rahim@email.com",
      phone: "+8801712345678",
      nationality: "Bangladeshi",
      status: "confirmed",
    },
    {
      bookingId: "BV-DEMO02",
      checkIn: new Date("2026-08-20"),
      checkOut: new Date("2026-08-22"),
      guests: 1,
      roomType: "beach-front-deluxe",
      name: "Sarah Johnson",
      email: "sarah@email.com",
      phone: "+14155551234",
      nationality: "American",
      status: "pending",
    },
    {
      bookingId: "BV-DEMO03",
      checkIn: new Date("2026-09-01"),
      checkOut: new Date("2026-09-05"),
      guests: 4,
      roomType: "royal-penthouse",
      name: "Tanaka Yuki",
      email: "tanaka@email.com",
      phone: "+81901234567",
      nationality: "Japanese",
      status: "pending",
    },
  ];

  for (const b of bookingData) {
    const existing = await prisma.booking.findUnique({ where: { bookingId: b.bookingId } });
    if (!existing) {
      await prisma.booking.create({ data: b });
    }
  }
  console.log(`✅ ${bookingData.length} sample bookings created`);

  const messages = [
    { name: "Ahmed Khan", email: "ahmed@email.com", phone: "+8801812345678", subject: "Group Booking Inquiry", message: "We have a group of 20 people looking to book for a corporate retreat in October. Can you provide group rates?", isRead: false },
    { name: "Maria Santos", email: "maria@email.com", subject: "Honeymoon Package", message: "We are getting married in December and interested in your honeymoon package.", isRead: true },
  ];

  for (const msg of messages) {
    const existing = await prisma.contactMessage.findFirst({ where: { email: msg.email, subject: msg.subject } });
    if (!existing) {
      await prisma.contactMessage.create({ data: { ...msg, phone: (msg as any).phone || "" } });
    }
  }
  console.log("✅ Sample contact messages created");

  const settings = [
    { key: "hotel_name", value: "BayView Luxury Resort" },
    { key: "hotel_email", value: "info@bayview.com" },
    { key: "hotel_phone", value: "+880 1XXX-XXXXXX" },
    { key: "hotel_address", value: "Laboni Beach, Cox's Bazar, Bangladesh" },
    { key: "check_in_time", value: "14:00" },
    { key: "check_out_time", value: "12:00" },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log("✅ Settings created");

  const gallery = [
    { title: "Ocean View Suite", imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop", category: "Rooms" },
    { title: "Resort Pool", imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop", category: "Pool" },
    { title: "Beach Sunset", imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop", category: "Beach" },
    { title: "Fine Dining", imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop", category: "Restaurant" },
    { title: "Spa Treatment", imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop", category: "Spa" },
    { title: "Royal Penthouse", imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop", category: "Rooms" },
  ];

  for (const g of gallery) {
    const existing = await prisma.gallery.findFirst({ where: { title: g.title } });
    if (!existing) {
      await prisma.gallery.create({ data: g });
    }
  }
  console.log("✅ Gallery items created");

  console.log("\n🎉 Seed completed successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed error:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
