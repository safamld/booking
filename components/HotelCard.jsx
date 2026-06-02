import Link from "next/link";

const EQUIPEMENTS = [
  { key: "wifi",       icon: "📶", label: "Wifi" },
  { key: "piscine",    icon: "🏊", label: "Piscine" },
  { key: "restaurant", icon: "🍽️", label: "Restaurant" },
  { key: "parking",    icon: "🅿️", label: "Parking" },
];

export default function HotelCard({ hotel }) {
  const noteColor = hotel.note >= 9 ? "bg-green-500" : hotel.note >= 8 ? "bg-blue-600" : "bg-orange-500";

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">

      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img src={hotel.image} alt={hotel.nom}
          className="w-full h-full object-cover hover:scale-105 transition duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {hotel.note >= 9 && (
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
              🏆 Excellent
            </span>
          )}
          {hotel.note >= 8.5 && hotel.note < 9 && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
              ⭐ Top Choix
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-blue-700 text-xs font-bold px-2 py-1 rounded-lg shadow">
          {"★".repeat(hotel.etoiles)}
        </div>

        {/* Region pill */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-black/50 backdrop-blur text-white text-xs px-2.5 py-1 rounded-full">
            📍 {hotel.region}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-bold text-gray-900 text-base leading-tight">{hotel.nom}</h3>
          <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">{hotel.description}</p>
        </div>

        {/* Équipements */}
        <div className="flex gap-3 flex-wrap">
          {EQUIPEMENTS.filter(e => hotel[e.key]).map(e => (
            <span key={e.key} className="text-xs text-gray-500 flex items-center gap-1">
              {e.icon} {e.label}
            </span>
          ))}
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-50 pt-3 mt-auto flex items-center justify-between gap-3">
          <div className={`${noteColor} text-white text-sm font-bold px-2.5 py-1 rounded-lg`}>
            {hotel.note.toFixed(1)}/10
          </div>
          <div className="text-right">
            {hotel.prixMin ? (
              <>
                <p className="text-xs text-gray-400">À partir de</p>
                <p className="text-blue-700 font-extrabold text-lg leading-none">
                  {hotel.prixMin.toLocaleString("fr-TN")} <span className="text-xs font-normal text-gray-400">DT/nuit</span>
                </p>
              </>
            ) : (
              <p className="text-gray-400 text-sm">Indisponible</p>
            )}
          </div>
        </div>

        {hotel.prixMin ? (
  <Link href={`/hotels/${hotel.id}`}
    className="block text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-xl transition shadow-sm shadow-blue-200">
    Voir les chambres →
  </Link>
) : (
  <div className="text-center bg-red-50 border border-red-200 text-red-600 text-sm font-semibold py-2.5 rounded-xl">
    🔴 Complet — Aucune chambre disponible
  </div>
)}
      </div>
    </div>
  );
}