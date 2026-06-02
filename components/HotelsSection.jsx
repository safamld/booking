'use client';

import { useState } from "react";
import HotelCard from "./HotelCard";
import SearchBar from "./SearchBar";

const EQUIPEMENTS = ["wifi", "piscine", "restaurant", "parking"];

export default function HotelsSection({ hotelsInitiaux }) {
  const [hotels, setHotels] = useState(hotelsInitiaux);
  const [tri, setTri] = useState("note");
  const [filtreEtoiles, setFiltreEtoiles] = useState(0);
  const [filtrePrixMax, setFiltrePrixMax] = useState(2000);
  const [filtreEquipements, setFiltreEquipements] = useState([]);
  const [showFiltres, setShowFiltres] = useState(false);

  function handleSearch(resultats) {
    setHotels(resultats);
  }

  function toggleEquipement(eq) {
    setFiltreEquipements((prev) =>
      prev.includes(eq) ? prev.filter((e) => e !== eq) : [...prev, eq]
    );
  }

  const hotelsFiltres = hotels
    .filter((h) => filtreEtoiles === 0 || h.etoiles >= filtreEtoiles)
    .filter((h) => !h.prixMin || h.prixMin <= filtrePrixMax)
    .filter((h) => filtreEquipements.every((eq) => h[eq] === true));

  const hotelsTries = [...hotelsFiltres].sort((a, b) => {
    if (tri === "note")    return b.note - a.note;
    if (tri === "prix")    return (a.prixMin ?? 9999) - (b.prixMin ?? 9999);
    if (tri === "etoiles") return b.etoiles - a.etoiles;
    return 0;
  });

  const nbFiltresActifs =
    (filtreEtoiles > 0 ? 1 : 0) +
    (filtrePrixMax < 2000 ? 1 : 0) +
    filtreEquipements.length;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">

      {/* Barre de recherche */}
      <SearchBar onSearch={handleSearch} />

      {/* Titre + contrôles */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mt-12 mb-4 gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Nos hébergements en Tunisie</h2>
          <p className="text-sm text-gray-400 mt-1">
            {hotelsTries.length} établissement{hotelsTries.length > 1 ? "s" : ""} trouvé{hotelsTries.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Bouton filtres */}
          <button
            onClick={() => setShowFiltres(!showFiltres)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold transition ${
              showFiltres || nbFiltresActifs > 0
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
            }`}
          >
            🎛 Filtres
            {nbFiltresActifs > 0 && (
              <span className="bg-white text-blue-600 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                {nbFiltresActifs}
              </span>
            )}
          </button>

          {/* Tri */}
          {[
            { val: "note",    label: "⭐ Note" },
            { val: "prix",    label: "💰 Prix" },
            { val: "etoiles", label: "🏨 Étoiles" },
          ].map(({ val, label }) => (
            <button
              key={val}
              onClick={() => setTri(val)}
              className={`px-3 py-2 rounded-full border transition font-medium text-sm ${
                tri === val
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Panel filtres */}
      {showFiltres && (
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Étoiles minimum */}
          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">⭐ Étoiles minimum</p>
            <div className="flex gap-2">
              {[0, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setFiltreEtoiles(n)}
                  className={`px-3 py-1.5 rounded-lg border text-sm font-semibold transition ${
                    filtreEtoiles === n
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                  }`}
                >
                  {n === 0 ? "Tous" : `${n}★`}
                </button>
              ))}
            </div>
          </div>

          {/* Prix max */}
          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">
              💰 Prix max : <span className="text-blue-600">{filtrePrixMax} DT</span> / nuit
            </p>
            <input
              type="range"
              min={50}
              max={2000}
              step={50}
              value={filtrePrixMax}
              onChange={(e) => setFiltrePrixMax(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>50 DT</span>
              <span>2000 DT</span>
            </div>
          </div>

          {/* Équipements */}
          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">🏊 Équipements</p>
            <div className="flex flex-wrap gap-2">
              {EQUIPEMENTS.map((eq) => (
                <button
                  key={eq}
                  onClick={() => toggleEquipement(eq)}
                  className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition capitalize ${
                    filtreEquipements.includes(eq)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
                  }`}
                >
                  {eq === "wifi" && "📶 WiFi"}
                  {eq === "piscine" && "🏊 Piscine"}
                  {eq === "restaurant" && "🍽️ Restaurant"}
                  {eq === "parking" && "🅿️ Parking"}
                </button>
              ))}
            </div>
          </div>

          {/* Reset */}
          {nbFiltresActifs > 0 && (
            <div className="md:col-span-3 flex justify-end">
              <button
                onClick={() => {
                  setFiltreEtoiles(0);
                  setFiltrePrixMax(2000);
                  setFiltreEquipements([]);
                }}
                className="text-sm text-red-500 hover:text-red-700 font-semibold underline"
              >
                ✕ Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      )}

      {/* Grille hôtels */}
      {hotelsTries.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-lg font-medium">Aucun hébergement trouvé.</p>
          <p className="text-sm mt-1">Modifiez vos filtres ou votre recherche.</p>
          <button
            onClick={() => {
              setFiltreEtoiles(0);
              setFiltrePrixMax(2000);
              setFiltreEquipements([]);
            }}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition"
          >
            Réinitialiser
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {hotelsTries.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </section>
  );
}