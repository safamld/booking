import Navbar from "@/components/Navbar";
import HotelsSection from "@/components/HotelsSection";
import { prisma } from "@/lib/prisma";

async function getHotels() {
  const hotels = await prisma.hotel.findMany({
    orderBy: { note: "desc" },
    include: {
      rooms: {
        where: { disponibilite: true },
        select: { id: true, type: true, prixParNuit: true, capacite: true },
        orderBy: { prixParNuit: "asc" },
      },
    },
  });
  return hotels.map((hotel) => ({
    ...hotel,
    prixMin: hotel.rooms.length > 0
      ? Math.min(...hotel.rooms.map((r) => r.prixParNuit))
      : null,
  }));
}

export default async function HotelsPage() {
  const hotels = await getHotels();

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <div className="bg-blue-700 text-white py-12 px-4 text-center">
        <h1 className="text-3xl font-extrabold">🏨 Tous nos hôtels en Tunisie</h1>
        <p className="mt-2 text-blue-100">
          {hotels.length} établissements — Hammamet, Djerba, Sousse, Tunis, Tozeur, Tataouine, Monastir
        </p>
      </div>

      <HotelsSection hotelsInitiaux={hotels} />

      <footer className="bg-gray-800 text-gray-400 text-sm text-center py-6 mt-8">
        <p>© 2025 TunisieBooking — Tous droits réservés</p>
        <p className="mt-1">📞 +216 71 000 000 &nbsp;|&nbsp; ✉️ contact@tunisiebooking.tn</p>
      </footer>
    </main>
  );
}