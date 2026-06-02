'use client';
import { useState } from "react";
import { signOut } from "next-auth/react";

const TABS = ["Vue d'ensemble", "Hôtels", "Réservations", "Utilisateurs"];
const STATUT_COLORS = {
  EN_ATTENTE: "bg-orange-100 text-orange-700",
  CONFIRMEE: "bg-green-100 text-green-700",
  ANNULEE: "bg-red-100 text-red-600",
};

export default function AdminDashboard({ hotels, reservations, users, session }) {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState("");

  const totalRevenu = reservations
    .filter(r => r.statut === "CONFIRMEE")
    .reduce((s, r) => s + r.prixTotal, 0);

  const chambresDispos = hotels.reduce((s, h) => s + h.rooms.filter(r => r.disponibilite).length, 0);

  async function updateStatut(id, statut) {
    await fetch(`/api/admin/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statut }),
    });
    window.location.reload();
  }

  async function toggleDisponibilite(roomId, current) {
    await fetch(`/api/admin/rooms/${roomId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ disponibilite: !current }),
    });
    window.location.reload();
  }

  async function deleteHotel(id) {
    if (!confirm("Supprimer cet hôtel et toutes ses chambres ?")) return;
    await fetch(`/api/hotels/${id}`, { method: "DELETE" });
    window.location.reload();
  }

  const filteredReservations = reservations.filter(r =>
    r.user.nom.toLowerCase().includes(search.toLowerCase()) ||
    r.room.hotel.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1d4ed8, #0ea5e9)" }} className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🌴</span>
            <div>
              <h1 className="text-white font-extrabold text-lg">TunisieBooking Admin</h1>
              <p className="text-blue-100 text-xs">Bonjour, {session.user.nom || session.user.email}</p>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="bg-white/20 hover:bg-white/30 text-white text-sm px-4 py-2 rounded-xl transition"
          >
            Déconnexion
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Hôtels", value: hotels.length, icon: "🏨", color: "blue" },
            { label: "Réservations", value: reservations.length, icon: "📋", color: "purple" },
            { label: "Chambres dispos", value: chambresDispos, icon: "🛏️", color: "green" },
            { label: "Revenu confirmé", value: `${totalRevenu.toLocaleString("fr-TN")} DT`, icon: "💰", color: "orange" },
          ].map(({ label, value, icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-2xl font-extrabold text-gray-800">{value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                tab === i ? "text-white shadow-md" : "bg-white text-gray-500 border border-gray-200 hover:border-blue-300"
              }`}
              style={tab === i ? { background: "linear-gradient(135deg, #1d4ed8, #0ea5e9)" } : {}}>
              {t}
            </button>
          ))}
        </div>

        {/* Tab: Vue d'ensemble */}
        {tab === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">Dernières réservations</h3>
              <div className="flex flex-col gap-3">
                {reservations.slice(0, 5).map(r => (
                  <div key={r.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-semibold text-gray-700">{r.user.nom}</p>
                      <p className="text-gray-400 text-xs">{r.room.hotel.nom}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-lg font-bold ${STATUT_COLORS[r.statut] || "bg-gray-100 text-gray-600"}`}>
                      {r.statut}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">Hôtels par région</h3>
              <div className="flex flex-col gap-2">
                {Object.entries(
                  hotels.reduce((acc, h) => { acc[h.region] = (acc[h.region] || 0) + 1; return acc; }, {})
                ).map(([region, count]) => (
                  <div key={region} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">📍 {region}</span>
                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-lg">{count} hôtel{count > 1 ? "s" : ""}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Hôtels */}
        {tab === 1 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-800">Tous les hôtels ({hotels.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    {["Hôtel", "Région", "Étoiles", "Note", "Chambres", "Actions"].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {hotels.map(h => (
                    <tr key={h.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={h.image} alt={h.nom} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          <span className="font-semibold text-gray-800">{h.nom}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500">📍 {h.region}</td>
                      <td className="px-4 py-3 text-yellow-500">{"★".repeat(h.etoiles)}</td>
                      <td className="px-4 py-3">
                        <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded-lg text-xs">{h.note}/10</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          {h.rooms.map(r => (
                            <div key={r.id} className="flex items-center gap-2">
                              <span className="text-xs text-gray-500 truncate max-w-[100px]">{r.type}</span>
                              <button
                                onClick={() => toggleDisponibilite(r.id, r.disponibilite)}
                                className={`text-xs px-2 py-0.5 rounded-lg font-bold transition ${
                                  r.disponibilite ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-red-100 text-red-600 hover:bg-red-200"
                                }`}>
                                {r.disponibilite ? "✅" : "❌"}
                              </button>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <a href={`/hotels/${h.id}`} target="_blank"
                            className="text-xs bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition font-medium">
                            Voir
                          </a>
                          <button onClick={() => deleteHotel(h.id)}
                            className="text-xs bg-red-50 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-100 transition font-medium">
                            Supprimer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Réservations */}
        {tab === 2 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <input
                type="text"
                placeholder="Rechercher par client ou hôtel..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full md:w-72 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    {["Client", "Hôtel / Chambre", "Dates", "Prix", "Statut", "Actions"].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredReservations.map(r => (
                    <tr key={r.id} className="hover:bg-gray-50 transition">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-gray-800">{r.user.nom}</p>
                        <p className="text-gray-400 text-xs">{r.user.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-700">{r.room.hotel.nom}</p>
                        <p className="text-gray-400 text-xs">{r.room.type}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        <p>📅 {new Date(r.dateDebut).toLocaleDateString("fr-TN")}</p>
                        <p>→ {new Date(r.dateFin).toLocaleDateString("fr-TN")}</p>
                      </td>
                      <td className="px-4 py-3 font-bold text-blue-700">{r.prixTotal.toLocaleString("fr-TN")} DT</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-lg font-bold ${STATUT_COLORS[r.statut] || "bg-gray-100 text-gray-600"}`}>
                          {r.statut}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          defaultValue={r.statut}
                          onChange={e => updateStatut(r.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                          <option value="EN_ATTENTE">En attente</option>
                          <option value="CONFIRMEE">Confirmer</option>
                          <option value="ANNULEE">Annuler</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Utilisateurs */}
        {tab === 3 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">Utilisateurs inscrits ({users.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    {["Nom", "Email", "Téléphone", "Inscrit le", "Réservations"].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map(u => {
                    const nbRes = reservations.filter(r => r.userId === u.id).length;
                    return (
                      <tr key={u.id} className="hover:bg-gray-50 transition">
                        <td className="px-4 py-3 font-semibold text-gray-800">{u.nom}</td>
                        <td className="px-4 py-3 text-gray-500">{u.email}</td>
                        <td className="px-4 py-3 text-gray-500">{u.telephone || "—"}</td>
                        <td className="px-4 py-3 text-gray-400 text-xs">{new Date(u.createdAt).toLocaleDateString("fr-TN")}</td>
                        <td className="px-4 py-3">
                          <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-lg">{nbRes}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}