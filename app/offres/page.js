import Navbar from "@/components/Navbar";
import Link from "next/link";

const offres = [
  {
    badge: "🔥 Meilleure vente",
    badgeColor: "bg-rose-500",
    titre: "Été Hammamet Tout Compris",
    description: "7 nuits en all-inclusive à Yasmine Hammamet, vols inclus au départ de Tunis.",
    region: "Hammamet",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800",
    // 📸 IMAGE — Remplacer par : /images/offres/hammamet.jpg
    prix: 890,
    ancienPrix: 1200,
    reduction: 26,
    duree: "7 nuits",
    etoiles: 4,
    places: 4,
    inclus: ["Vols A/R", "All inclusive", "Transferts"],
  },
  {
    badge: "🌴 Île de rêve",
    badgeColor: "bg-emerald-600",
    titre: "Escapade Djerba 4★",
    description: "5 nuits en demi-pension sur l'île de Djerba, plage privée et transferts inclus.",
    region: "Djerba",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800",
    // 📸 IMAGE — Remplacer par : /images/offres/djerba.jpg
    prix: 650,
    ancienPrix: 850,
    reduction: 24,
    duree: "5 nuits",
    etoiles: 4,
    places: 6,
    inclus: ["Demi-pension", "Plage privée", "Transferts"],
  },
  {
    badge: "🐪 Évasion désert",
    badgeColor: "bg-orange-600",
    titre: "Désert & Dunes Tozeur",
    description: "3 nuits au cœur du Sahara tunisien, balade en dromadaire et nuit sous les étoiles.",
    region: "Tozeur",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800",
    // 📸 IMAGE — Remplacer par : /images/offres/tozeur.jpg
    prix: 420,
    ancienPrix: 580,
    reduction: 28,
    duree: "3 nuits",
    etoiles: 3,
    places: 8,
    inclus: ["Transport 4x4", "Guide", "Demi-pension"],
  },
  {
    badge: "🕌 Charme & Culture",
    badgeColor: "bg-purple-600",
    titre: "Week-end Sidi Bou Said",
    description: "2 nuits dans un riad de charme à Sidi Bou Said avec vue sur le golfe de Tunis.",
    region: "Tunis",
    image: "https://images.unsplash.com/photo-1559825481-12a05cc00344?q=80&w=800",
    // 📸 IMAGE — Remplacer par : /images/offres/sidi-bou-said.jpg
    prix: 290,
    ancienPrix: 380,
    reduction: 24,
    duree: "2 nuits",
    etoiles: 4,
    places: 3,
    inclus: ["Petit-déjeuner", "Visite guidée"],
  },
  {
    badge: "💆 Bien-être",
    badgeColor: "bg-pink-600",
    titre: "Thalasso & Spa Sousse",
    description: "5 nuits avec soins thalasso à Port El Kantaoui, demi-pension et piscine chauffée.",
    region: "Sousse",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800",
    // 📸 IMAGE — Remplacer par : /images/offres/sousse-spa.jpg
    prix: 720,
    ancienPrix: 950,
    reduction: 24,
    duree: "5 nuits",
    etoiles: 5,
    places: 5,
    inclus: ["2 soins inclus", "Demi-pension", "Piscine chauffée"],
  },
  {
    badge: "⭐ Star Wars",
    badgeColor: "bg-gray-700",
    titre: "Ksar & Star Wars Tataouine",
    description: "2 nuits dans un ksar berbère authentique avec visite des décors de Star Wars.",
    region: "Tataouine",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=800",
    // 📸 IMAGE — Remplacer par : /images/offres/tataouine.jpg
    prix: 180,
    ancienPrix: 250,
    reduction: 28,
    duree: "2 nuits",
    etoiles: 3,
    places: 10,
    inclus: ["Guide", "Visite décors"],
  },
];

function Etoiles({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i < count ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function OffresPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* ─── Hero ─── */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-amber-500 overflow-hidden">
        <div className="absolute inset-0 opacity-10 select-none pointer-events-none">
          <div className="absolute top-6 left-10 text-8xl">🌴</div>
          <div className="absolute bottom-4 right-14 text-7xl">✈️</div>
          <div className="absolute top-14 right-36 text-5xl">🌊</div>
          <div className="absolute bottom-10 left-36 text-6xl">🏖️</div>
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-bold px-4 py-2 rounded-full mb-6 shadow">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Offres limitées — Jusqu&apos;à −30%
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
            Nos meilleures offres<br />
            <span className="text-amber-300">du moment</span>
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Des séjours soigneusement sélectionnés à travers la Tunisie,
            aux meilleurs prix en Dinars Tunisiens.
          </p>
        </div>
      </section>

      {/* ─── Bandeau urgence ─── */}
      <div className="bg-gray-900 text-white py-2.5 text-center text-sm font-medium">
        ⏰ Offres valables jusqu&apos;au{" "}
        <span className="text-amber-400 font-bold">30 juin 2025</span>
        {" "}— Réservez maintenant, payez à l&apos;hôtel
      </div>

      {/* ─── Grille ─── */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{offres.length} offres disponibles</h2>
            <p className="text-gray-400 text-sm mt-0.5">Prix par personne en Dinars Tunisiens (DT)</p>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-sm text-gray-500 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Paiement sécurisé · Annulation flexible
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {offres.map((offre, i) => (
            <article key={i}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
              
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offre.image}
                  alt={offre.titre}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Badge réduction */}
                <div className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-black px-2.5 py-1 rounded-full shadow-lg">
                  −{offre.reduction}%
                </div>
                {/* Badge type */}
                <div className={`absolute top-3 left-3 ${offre.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full shadow`}>
                  {offre.badge}
                </div>
                {/* Places */}
                {offre.places <= 6 && (
                  <div className="absolute bottom-3 left-3 bg-gray-900/75 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
                    🔴 {offre.places} places restantes
                  </div>
                )}
              </div>

              {/* Corps */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {offre.region}
                  </span>
                  <Etoiles count={offre.etoiles} />
                </div>

                <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-blue-600 transition-colors leading-snug">
                  {offre.titre}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                  {offre.description}
                </p>

                {/* Inclus */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-md">
                    ⏱ {offre.duree}
                  </span>
                  {offre.inclus.map((item) => (
                    <span key={item} className="bg-amber-50 text-amber-700 text-xs font-medium px-2 py-0.5 rounded-md">
                      ✓ {item}
                    </span>
                  ))}
                </div>

                {/* Prix + CTA */}
                <div className="flex items-end justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400 line-through">
                      {offre.ancienPrix.toLocaleString("fr-TN")} DT
                    </p>
                    <p className="text-2xl font-black text-blue-700">
                      {offre.prix.toLocaleString("fr-TN")}
                      <span className="text-sm font-bold ml-1">DT</span>
                    </p>
                  </div>
                  <Link
                    href={`/hotels?region=${offre.region}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition shadow-sm hover:shadow-md"
                  >
                    Réserver →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-600 py-14 px-4 mx-4 mb-10 rounded-3xl max-w-5xl md:mx-auto text-center text-white">
        <h2 className="text-3xl font-black mb-3">Vous ne trouvez pas votre bonheur ?</h2>
        <p className="text-blue-200 mb-7 text-lg">
          Recherchez parmi nos{" "}
          <span className="text-amber-300 font-bold">+200 hébergements</span>{" "}
          à travers toute la Tunisie.
        </p>
        <Link
          href="/hotels"
          className="inline-block bg-amber-500 hover:bg-amber-400 text-white font-black text-lg px-10 py-4 rounded-2xl transition-all shadow-lg hover:scale-105"
        >
          🔍 Explorer tous les hébergements
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-sm text-center py-6 mt-4">
        <p className="text-white font-bold text-base mb-1">
          🌴 <span className="text-amber-400">Tun</span>Stay
        </p>
        <p>© 2025 TunStay — Tous droits réservés</p>
        <p className="mt-1">📞 +216 71 000 000 &nbsp;|&nbsp; ✉️ contact@tunstay.tn</p>
      </footer>
    </main>
  );
}