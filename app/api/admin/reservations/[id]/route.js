import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  const { id } = await params;
  const { statut } = await request.json();
  const reservation = await prisma.reservation.update({ where: { id }, data: { statut } });
  return NextResponse.json(reservation);
}