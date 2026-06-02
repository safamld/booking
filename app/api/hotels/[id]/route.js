import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request, { params }) {
  try {
    const hotel = await prisma.hotel.findUnique({
      where: { id: params.id },
      include: {
        rooms: {
          orderBy: { prixParNuit: "asc" },
        },
      },
    });
    if (!hotel) return NextResponse.json({ error: "Hôtel introuvable" }, { status: 404 });
    return NextResponse.json(hotel);
  } catch (e) {
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
export async function DELETE(request, { params }) {
  const { id } = await params;
  await prisma.hotel.delete({ where: { id } });
  return NextResponse.json({ success: true });
}