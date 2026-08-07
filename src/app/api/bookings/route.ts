import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

function generateBookingId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "BV-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { checkIn, checkOut, guests, roomType, specialRequests, name, email, phone, nationality } = body;

    if (!checkIn || !checkOut || !guests || !roomType || !name || !email || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    let customer = await prisma.customer.findUnique({ where: { email } });
    if (!customer) {
      customer = await prisma.customer.create({
        data: { name, email, phone, nationality: nationality || "" },
      });
    }

    const room = await prisma.room.findFirst({ where: { slug: roomType } });

    const booking = await prisma.booking.create({
      data: {
        bookingId: generateBookingId(),
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        guests: parseInt(String(guests)),
        roomType,
        specialRequests: specialRequests || null,
        name,
        email,
        phone,
        nationality: nationality || "",
        status: "pending",
        roomId: room?.id || null,
        customerId: customer.id,
      },
    });

    return NextResponse.json({
      success: true,
      booking: { id: booking.bookingId, status: booking.status },
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
