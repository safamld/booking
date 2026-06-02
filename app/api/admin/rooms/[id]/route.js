import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  const { id } = await params;
  const { disponibilite } = await request.json();
  const room = await prisma.room.update({ where: { id }, data: { disponibilite } });
  return NextResponse.json(room);
}