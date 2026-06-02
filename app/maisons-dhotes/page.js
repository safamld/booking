import Navbar from "@/components/Navbar";
import HotelsSection from "@/components/HotelsSection";
import { prisma } from "@/lib/prisma";

async function getMaisons() {
  const hotels = await prisma.hotel.findMany({
    where: { type: "maison_hotes" },
    orderBy: { note: "desc" },
    include: {
      rooms: {
        where: { disponibilite: true },
        select: { id: true, type: true, prixParNuit: true, capacite: true },
        orderBy: { prixParNuit: "asc" },
      },
    },
  });
  return hotels.map(h => ({
    ...h,
    prixMin: h.rooms.length > 0 ? Math.min(...h.rooms.map(r => r.prixParNuit)) : null,
  }));
}

export default async function MaisonsDhotesPage() {
  const maisons = await getMaisons();

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-gradient-to-r from-amber-500 to-orange-400 text-white py-12 px-4 text-center">
        <h1 className="text-3xl font-extrabold">🏡 Maisons d'hôtes & Riads</h1>
        <p className="mt-2 text-amber-100">
          {maisons.length} maisons d'hôtes authentiques — Tozeur, Tataouine, Sidi Bou Said...
        </p>
      </div>
      <HotelsSection hotelsInitiaux={maisons} />
      <footer className="bg-gray-800 text-gray-400 text-sm text-center py-6 mt-8">
        <p>© 2025 TunisieBooking — Tous droits réservés</p>
        <p className="mt-1">📞 +216 71 000 000 &nbsp;|&nbsp; ✉️ contact@tunisiebooking.tn</p>
      </footer>
    </main>
  );
}