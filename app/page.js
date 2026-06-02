import Navbar from "@/components/Navbar";
import HotelsSection from "@/components/HotelsSection";
import Chatbot from "@/components/Chatbot";
import { prisma } from "@/lib/prisma";





async function getHotels() {
  try {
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
      prixMin: hotel.rooms.length > 0 ? Math.min(...hotel.rooms.map((r) => r.prixParNuit)) : null,
    }));
  } catch (e) {
    console.error(e);
    return [];
  }
}

export default async function HomePage() {
  const hotels = await getHotels();

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[580px] flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?q=80&w=1600')", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-800/60 to-blue-900/80" />

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-500/90 text-white text-xs font-bold px-4 py-2 rounded-full mb-5 shadow-lg">
            🏆 Meilleurs prix garantis en Tunisie
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
            Votre séjour de rêve<br />
            <span className="text-orange-400">en Tunisie</span>
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Hammamet, Djerba, Sousse, Tozeur... Réservez votre hôtel au meilleur prix en Dinars Tunisiens.
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-6 md:gap-12">
            {[
              { val: "500+", label: "Hôtels" },
              { val: "50k+", label: "Clients satisfaits" },
              { val: "24/7", label: "Support client" },
              { val: "#1", label: "Booking Tunisie" },
            ].map(({ val, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl md:text-3xl font-extrabold text-orange-400">{val}</p>
                <p className="text-xs md:text-sm text-blue-200 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vague décorative */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,60 L0,60 Z" fill="#f9fafb" />
          </svg>
        </div>
      </section>

      {/* Avantages */}
      <section className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: "💰", title: "Prix en DT", desc: "Pas de frais cachés" },
          { icon: "✅", title: "Confirmé instantané", desc: "Réservation immédiate" },
          { icon: "🔒", title: "Paiement sécurisé", desc: "100% sécurisé" },
          { icon: "📞", title: "Support 24/7", desc: "Toujours disponible" },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-white rounded-2xl p-4 text-center shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="text-3xl mb-2">{icon}</div>
            <p className="font-bold text-gray-800 text-sm">{title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
          </div>
        ))}
      </section>

      <HotelsSection hotelsInitiaux={hotels} />

      {/* CTA */}
      <section className="bg-blue-700 text-white py-16 px-4 text-center my-8 mx-4 rounded-3xl max-w-5xl md:mx-auto">
        <h2 className="text-3xl font-extrabold mb-3">Besoin d'aide pour choisir ?</h2>
        <p className="text-blue-200 mb-6">Notre assistant IA connaît tous nos hôtels et peut vous guider en temps réel.</p>
        <a href="tel:+21671000000"
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-2xl text-lg transition shadow-xl shadow-orange-900/30">
          📞 Appelez-nous maintenant
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4 mt-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-extrabold text-xl">🌴 TunisieBooking</p>
            <p className="text-sm mt-1">Votre agence de voyage en ligne #1 en Tunisie</p>
          </div>
          <div className="text-sm text-center md:text-right">
            <p>📞 +216 71 000 000</p>
          <p className="text-white font-extrabold text-xl">
  🌴 <span className="text-amber-400">Tun</span>Stay
</p>
<p className="text-sm mt-1">Votre hébergement en ligne #1 en Tunisie</p>
<p className="mt-2 text-gray-600">© 2025 TunStay — Tous droits réservés</p>
          </div>
        </div>
      </footer>

      <Chatbot />
    </main>
  );
}