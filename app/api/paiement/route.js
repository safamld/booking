import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { envoyerConfirmationReservation } from "@/lib/email/mailer";

export async function POST(request) {
  try {
    const { reservationId, methode, derniers4 } = await request.json();

    if (!reservationId) {
      return NextResponse.json({ error: "reservationId manquant" }, { status: 400 });
    }

    const reservation = await prisma.reservation.update({
      where: { id: reservationId },
      data: {
        paiementStatut: "PAYE",
        paiementMethode: `${methode}_****${derniers4}`,
        statut: "CONFIRMEE",
      },
      include: {
        room: { include: { hotel: true } },
        user: true,
      },
    });

    // Email de confirmation
    try {
      await envoyerConfirmationReservation(reservation);
    } catch (e) {
      console.error("⚠️ Email non envoyé :", e.message);
    }

    return NextResponse.json({ success: true, reservation });
  } catch (e) {
    console.error("[API /paiement]", e);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}