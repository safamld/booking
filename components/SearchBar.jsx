'use client';

import { useState } from "react";

const REGIONS = ["Toutes", "Hammamet", "Djerba", "Sousse", "Tunis", "Tozeur", "Monastir", "Tabarka"];

export default function SearchBar({ onSearch }) {
  const [region, setRegion] = useState("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [voyageurs, setVoyageurs] = useState(2);
  const [loading, setLoading] = useState(false);
  const REGIONS = ["Toutes", "Hammamet", "Djerba", "Sousse", "Tunis", "Tozeur", "Tataouine", "Monastir"];

  async function handleSearch() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (region && region !== "Toutes") params.set("region", region);
      const res = await fetch(`/api/hotels?${params.toString()}`);
      const data = await res.json();
      if (data.success) onSearch(data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 w-full max-w-4xl mx-auto -mt-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        
        {/* Région */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Destination</label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r === "Toutes" ? "" : r}>{r}</option>
            ))}
          </select>
        </div>

        {/* Date début */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Arrivée</label>
          <input
            type="date"
            value={dateDebut}
            onChange={(e) => setDateDebut(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Date fin */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Départ</label>
          <input
            type="date"
            value={dateFin}
            onChange={(e) => setDateFin(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Voyageurs + Bouton */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Voyageurs</label>
          <div className="flex gap-2">
            <input
              type="number"
              min={1}
              max={10}
              value={voyageurs}
              onChange={(e) => setVoyageurs(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-16 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-4 py-2 text-sm transition disabled:opacity-60"
            >
              {loading ? "..." : "🔍 Chercher"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}