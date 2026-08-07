import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ rooms });
  } catch (error) {
    console.error("Fetch rooms error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, slug, description, price, maxGuests, bedType, facilities, isAvailable } = body;

    const room = await prisma.room.create({
      data: {
        name,
        slug,
        description: description || "",
        price: parseFloat(price) || 0,
        maxGuests: parseInt(maxGuests) || 2,
        bedType: bedType || "King Bed",
        facilities: facilities || "",
        isAvailable: isAvailable !== false,
      },
    });

    return NextResponse.json({ room });
  } catch (error) {
    console.error("Create room error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
