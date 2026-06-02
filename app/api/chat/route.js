import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function normalize(str) {
  return str?.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_]/g, " ").trim() ?? "";
}

export async function POST(request) {
  try {
    const { messages } = await request.json();
    const lastMessage = messages[messages.length - 1]?.content ?? "";
    const q = normalize(lastMessage);

    const hotels = await prisma.hotel.findMany({
      include: {
        rooms: {
          where: { disponibilite: true },
          orderBy: { prixParNuit: "asc" },
        },
      },
      orderBy: { note: "desc" },
    });

    // --- Détection intention ---

    // Recherche par région
    const regions = ["hammamet", "djerba", "sousse", "tunis", "tozeur", "monastir", "tabarka", "tataouine", "nabeul", "mahdia"];
    const regionTrouvee = regions.find((r) => q.includes(r));

    // Recherche par budget
    const budgetMatch = q.match(/(\d+)\s*(dt|dinar|dinars)?/);
    const budget = budgetMatch ? parseInt(budgetMatch[1]) : null;

    // Mots-clés équipements
    const veuxPiscine = q.includes("piscine");
    const veuxWifi = q.includes("wifi") || q.includes("internet");
    const veuxRestaurant = q.includes("restaurant") || q.includes("manger");
    const veuxParking = q.includes("parking") || q.includes("voiture");

    // Étoiles
    const etoilesMatch = q.match(/(\d)\s*etoile/);
    const etoiles = etoilesMatch ? parseInt(etoilesMatch[1]) : null;

    // Salutations
    const salutations = ["bonjour", "salam", "salut", "hello", "bonsoir", "hi"];
    if (salutations.some((s) => q.includes(s))) {
      return NextResponse.json({
        reply: "🌴 Bonjour ! Bienvenue sur TunisieBooking.\n\nJe peux vous aider à trouver un hôtel selon :\n• 📍 Région (Hammamet, Djerba, Sousse...)\n• 💰 Budget en DT\n• ⭐ Nombre d'étoiles\n• 🏊 Équipements (piscine, wifi...)\n\nQue recherchez-vous ?"
      });
    }

    // Question sur les régions disponibles
    if (q.includes("region") || q.includes("ville") || q.includes("ou") || q.includes("destination")) {
      const regionsDispos = [...new Set(hotels.map((h) => h.region))].filter(Boolean);
      return NextResponse.json({
        reply: `📍 Nous avons des hôtels dans ces destinations :\n\n${regionsDispos.map((r) => `• ${r}`).join("\n")}\n\nQuelle destination vous intéresse ?`
      });
    }

    // Filtrage des hôtels
    let resultats = hotels.filter((h) => {
      if (regionTrouvee && !normalize(h.region).includes(regionTrouvee)) return false;
      if (etoiles && h.etoiles !== etoiles) return false;
      if (veuxPiscine && !h.piscine) return false;
      if (veuxWifi && !h.wifi) return false;
      if (veuxRestaurant && !h.restaurant) return false;
      if (veuxParking && !h.parking) return false;
      if (budget) {
        const prixMin = h.rooms.length > 0 ? Math.min(...h.rooms.map((r) => r.prixParNuit)) : null;
        if (!prixMin || prixMin > budget) return false;
      }
      return true;
    });

    // Trier par note
    resultats = resultats.sort((a, b) => b.note - a.note).slice(0, 4);

    if (resultats.length === 0) {
      let suggestion = "Essayez d'élargir votre recherche";
      if (budget && budget < 100) suggestion = "Votre budget est peut-être trop bas, essayez au-dessus de 100 DT";
      if (regionTrouvee) suggestion = `Nous n'avons pas encore d'hôtels à ${regionTrouvee} correspondant à vos critères`;

      return NextResponse.json({
        reply: `😕 Aucun hôtel trouvé pour votre recherche.\n\n💡 ${suggestion}.\n\nVoulez-vous voir tous nos hôtels disponibles ?`
      });
    }

    const lignes = resultats.map((h) => {
      const prixMin = h.rooms.length > 0 ? Math.min(...h.rooms.map((r) => r.prixParNuit)) : null;
      const equipements = [
        h.wifi && "📶 Wifi",
        h.piscine && "🏊 Piscine",
        h.restaurant && "🍽️ Restaurant",
        h.parking && "🅿️ Parking",
      ].filter(Boolean).join(" · ");

      return `🏨 *${h.nom}* — ${h.region}
⭐ ${"★".repeat(h.etoiles)} · Note: ${h.note}/10
${equipements || "Équipements basiques"}
💰 À partir de ${prixMin ? prixMin.toLocaleString("fr-TN") + " DT/nuit" : "Nous contacter"}`;
    });

    const intro = regionTrouvee
      ? `🔍 ${resultats.length} hôtel(s) trouvé(s) à ${regionTrouvee.charAt(0).toUpperCase() + regionTrouvee.slice(1)} :`
      : `🔍 ${resultats.length} hôtel(s) correspondent à votre recherche :`;

    return NextResponse.json({
      reply: `${intro}\n\n${lignes.join("\n\n")}\n\n👉 Souhaitez-vous réserver ou avoir plus d'infos sur l'un de ces hôtels ?`
    });

  } catch (error) {
    console.error("[API /chat] Erreur:", error);
    return NextResponse.json(
      { reply: "❌ Erreur serveur. Réessayez dans un instant." },
      { status: 500 }
    );
  }
}