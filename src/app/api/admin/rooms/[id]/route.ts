import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const room = await prisma.room.update({
      where: { id },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.slug !== undefined && { slug: body.slug }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.price !== undefined && { price: parseFloat(String(body.price)) }),
        ...(body.maxGuests !== undefined && { maxGuests: parseInt(String(body.maxGuests)) }),
        ...(body.bedType !== undefined && { bedType: body.bedType }),
        ...(body.facilities !== undefined && { facilities: body.facilities }),
        ...(body.isAvailable !== undefined && { isAvailable: body.isAvailable }),
      },
    });
    return NextResponse.json({ room });
  } catch (error) {
    console.error("Update room error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.room.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete room error:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
