'use client';
import { useState, useEffect } from "react";
import PaymentModal from "./PaymentModal";
import { useRouter } from "next/navigation";

export default function ReservationForm({ hotel, rooms }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    nom: "", email: "", telephone: "",
    roomId: rooms[0]?.id ?? "",
    dateDebut: "", dateFin: "",
    nbVoyageurs: 1, commentaire: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reservation, setReservation] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("tunstay_user");
      if (stored) {
        const u = JSON.parse(stored);
        setUser(u);
        setForm(p => ({ ...p, nom: u.nom || "", email: u.email || "", telephone: u.telephone || "" }));
      }
    } catch {}
  }, []);

  const room = rooms.find(r => r.id === form.roomId);
  const nuits = form.dateDebut && form.dateFin
    ? Math.max(0, Math.ceil((new Date(form.dateFin) - new Date(form.dateDebut)) / 86400000))
    : 0;
  const prixTotal = room ? room.prixParNuit * nuits : 0;
  const today = new Date().toISOString().split("T")[0];

  async function submit() {
    // Si connecté, pré-remplir nom/email/telephone depuis user
    const nomFinal = user ? user.nom : form.nom;
    const emailFinal = user ? user.email : form.email;
    const telFinal = user ? (user.telephone || '') : form.telephone;
    setError(null);
    const nomOk = user ? user.nom : form.nom;
    const emailOk = user ? user.email : form.email;
    if (!nomOk || !emailOk || !form.roomId || !form.dateDebut || !form.dateFin)
      return setError("Veuillez remplir tous les champs obligatoires.");
    if (new Date(form.dateFin) <= new Date(form.dateDebut))
      return setError("La date de fin doit être après la date de début.");
    setLoading(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
body: JSON.stringify({ ...form, nom: nomFinal, email: emailFinal, telephone: telFinal, userId: user?.id ?? null }),      });
      const data = await res.json();
      setReservation({ ...data.reservation, hotel, nom: nomFinal, email: emailFinal });
    } catch { setError("Erreur serveur. Réessayez."); }
    finally { setLoading(false); }
  }

  const inputClass = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const inputStyle = { backgroundColor: "#fff", color: "#111" };

  return (
    <>
      {reservation && (
        <PaymentModal reservation={reservation} onSuccess={() => router.push("/?reserve=1")} onClose={() => setReservation(null)} />
      )}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
        <h3 className="text-lg font-bold text-gray-800 mb-5">📅 Réserver</h3>
        <div className="flex flex-col gap-4">

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Chambre</label>
            <select value={form.roomId} onChange={e => setForm(p => ({ ...p, roomId: e.target.value }))} style={inputStyle} className={inputClass}>
              {rooms.map(r => <option key={r.id} value={r.id}>{r.type} — {r.prixParNuit.toFixed(3)} TND/nuit</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Arrivée</label>
              <input type="date" min={today} value={form.dateDebut} onChange={e => setForm(p => ({ ...p, dateDebut: e.target.value }))} style={inputStyle} className={inputClass} />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Départ</label>
              <input type="date" min={form.dateDebut ? new Date(new Date(form.dateDebut).getTime() + 86400000).toISOString().split("T")[0] : today} value={form.dateFin} onChange={e => setForm(p => ({ ...p, dateFin: e.target.value }))} style={inputStyle} className={inputClass} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Voyageurs</label>
            <select value={form.nbVoyageurs} onChange={e => setForm(p => ({ ...p, nbVoyageurs: +e.target.value }))} style={inputStyle} className={inputClass}>
              {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n} voyageur{n > 1 ? "s" : ""}</option>)}
            </select>
          </div>

          {user ? (
            <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {user.nom?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-gray-800 truncate">{user.nom}</div>
                <div className="text-xs text-gray-500 truncate">{user.email}</div>
                {user.telephone && <div className="text-xs text-gray-400">{user.telephone}</div>}
              </div>
              <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-1 rounded-lg flex-shrink-0">✓ Connecté</span>
            </div>
          ) : (
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-700 flex items-center gap-2">
                <span>💡</span>
                <span><a href="/connexion" className="font-semibold underline">Connectez-vous</a> pour remplir automatiquement vos infos.</span>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Nom complet *</label>
                <input type="text" placeholder="Ahmed Ben Ali" value={form.nom} onChange={e => setForm(p => ({ ...p, nom: e.target.value }))} style={inputStyle} className={inputClass} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Email *</label>
                <input type="email" placeholder="ahmed@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} style={inputStyle} className={inputClass} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Téléphone</label>
                <input type="tel" placeholder="+216 XX XXX XXX" value={form.telephone} onChange={e => setForm(p => ({ ...p, telephone: e.target.value }))} style={inputStyle} className={inputClass} />
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Commentaire</label>
            <textarea placeholder="Demande spéciale..." value={form.commentaire} rows={2} onChange={e => setForm(p => ({ ...p, commentaire: e.target.value }))} style={inputStyle} className={`${inputClass} resize-none`} />
          </div>

          {nuits > 0 && (
            <div className="bg-blue-50 rounded-xl px-4 py-3 flex justify-between items-center">
              <span className="text-sm text-gray-600">{nuits} nuit{nuits > 1 ? "s" : ""} × {room?.prixParNuit.toFixed(3)} TND</span>
              <span className="font-bold text-blue-700 text-lg">{prixTotal.toFixed(3)} TND</span>
            </div>
          )}

          {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">⚠️ {error}</div>}

          <button onClick={submit} disabled={loading} className="w-full py-3.5 rounded-xl font-bold text-white text-sm disabled:opacity-50 transition bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-200">
            {loading ? "Vérification..." : "💳 Continuer vers le paiement →"}
          </button>
          <p className="text-center text-xs text-gray-400">🔒 Paiement 100% sécurisé</p>
        </div>
      </div>
    </>
  );
}
