import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { nom, email, telephone, motDePasse } = await request.json();

    if (!nom || !email || !motDePasse) {
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
    }

    const existe = await prisma.user.findUnique({ where: { email } });
    if (existe) {
      return NextResponse.json({ error: "Un compte avec cet email existe déjà." }, { status: 409 });
    }

    const hash = await bcrypt.hash(motDePasse, 12);
    const user = await prisma.user.create({
      data: { nom, email, telephone: telephone || null, motDePasse: hash },
    });

    return NextResponse.json({ success: true, userId: user.id }, { status: 201 });
  } catch (e) {
    console.error("[API inscription]", e);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}