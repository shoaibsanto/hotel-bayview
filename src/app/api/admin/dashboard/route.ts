import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      completedBookings,
      totalRooms,
      totalCustomers,
      unreadMessages,
      recentBookings,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: "pending" } }),
      prisma.booking.count({ where: { status: "confirmed" } }),
      prisma.booking.count({ where: { status: "cancelled" } }),
      prisma.booking.count({ where: { status: "completed" } }),
      prisma.room.count(),
      prisma.customer.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.booking.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
        select: {
          id: true,
          bookingId: true,
          name: true,
          email: true,
          roomType: true,
          checkIn: true,
          checkOut: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    return NextResponse.json({
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      completedBookings,
      totalRooms,
      totalCustomers,
      unreadMessages,
      recentBookings,
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return NextResponse.json({ error: "Failed to load dashboard" }, { status: 500 });
  }
}
