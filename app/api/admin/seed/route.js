import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function GET() {
  const exists = await prisma.admin.findUnique({ where: { email: "admin@tunisiebooking.tn" } });
  if (exists) return NextResponse.json({ message: "Admin déjà créé" });

  const hash = await bcrypt.hash("Admin1234!", 12);
  await prisma.admin.create({
    data: { email: "admin@tunisiebooking.tn", motDePasse: hash, nom: "Super Admin" },
  });
  return NextResponse.json({ message: "✅ Admin créé", email: "admin@tunisiebooking.tn", motDePasse: "Admin1234!" });
}