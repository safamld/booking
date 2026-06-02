import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { envoyerConfirmationReservation } from "@/lib/email/mailer";

export async function POST(request) {
  try {
    const body = await request.json();
    const { nom, email, telephone, roomId, dateDebut, dateFin, nbVoyageurs, commentaire } = body;

    if (!nom || !email || !roomId || !dateDebut || !dateFin) {
      return NextResponse.json({ error: "Champs obligatoires manquants" }, { status: 400 });
    }

    const debut = new Date(dateDebut);
    const fin   = new Date(dateFin);

    if (fin <= debut) {
      return NextResponse.json({ error: "La date de fin doit être après la date de début" }, { status: 400 });
    }

    const nuits = Math.ceil((fin - debut) / (1000 * 60 * 60 * 24));

    const room = await prisma.room.findUnique({
      where: { id: roomId },
      include: { hotel: true },
    });
    if (!room) return NextResponse.json({ error: "Chambre introuvable" }, { status: 404 });

    const prixTotal = room.prixParNuit * nuits;

    // Créer ou trouver l'utilisateur
    // Utiliser l'userId si fourni, sinon chercher par email
let user = null;
if (body.userId) {
  user = await prisma.user.findUnique({ where: { id: body.userId } });
}
if (!user) {
  user = await prisma.user.findUnique({ where: { email } });
}
if (!user) {
  user = await prisma.user.create({
    data: {
      nom,
      email,
      telephone: telephone ?? null,
      motDePasse: Math.random().toString(36).slice(-8),
    },
  });
}

    // Vérifier chevauchement
    const chevauchement = await prisma.reservation.findFirst({
      where: {
        roomId,
        statut: { not: "ANNULEE" },
        AND: [
          { dateDebut: { lt: fin } },
          { dateFin:   { gt: debut } },
        ],
      },
    });
    if (chevauchement) {
      return NextResponse.json(
        { error: "Cette chambre n'est pas disponible pour ces dates" },
        { status: 409 }
      );
    }

    // Créer la réservation
    const reservation = await prisma.reservation.create({
      data: {
        userId:      user.id,
        roomId,
        dateDebut:   debut,
        dateFin:     fin,
        prixTotal,
        nbVoyageurs: nbVoyageurs ?? 1,
        commentaire: commentaire ?? null,
        statut:      "EN_ATTENTE",
      },
      include: {
        room: { include: { hotel: true } },
        user: true,
      },
    });

    // Envoyer l'email de confirmation
    try {
      await envoyerConfirmationReservation(reservation);
      console.log("✅ Email de confirmation envoyé à", email);
    } catch (emailErr) {
      // L'email échoue silencieusement — la réservation est quand même créée
      console.error("⚠️ Email non envoyé :", emailErr.message);
    }

    return NextResponse.json({ success: true, reservation }, { status: 201 });

  } catch (e) {
    console.error("[API /reservations]", e);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}