'use client';
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function InscriptionPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nom: "", email: "", telephone: "", motDePasse: "", confirm: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError(null);
    if (form.motDePasse !== form.confirm) return setError("Les mots de passe ne correspondent pas.");
    if (form.motDePasse.length < 6) return setError("Le mot de passe doit contenir au moins 6 caractères.");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom: form.nom, email: form.email, telephone: form.telephone, motDePasse: form.motDePasse }),
      });
      const data = await res.json();
      localStorage.setItem("tunstay_user", JSON.stringify({
        id: data.userId, nom: form.nom, email: form.email, telephone: form.telephone || null,
      }));
      router.push("/?inscrit=1");
      router.refresh();
    } catch { setError("Erreur serveur. Réessayez."); }
    finally { setLoading(false); }
  }

  const ic = "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";
  const is = { backgroundColor: "#fff", color: "#111" };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-4xl">🌴</span>
            <span className="text-2xl font-black"><span className="text-amber-500">Tun</span><span className="text-blue-700">Stay</span></span>
          </Link>
          <p className="text-gray-500 text-sm mt-2">Créez votre compte pour réserver</p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Créer un compte</h2>
          <div className="flex flex-col gap-4">
            <div><label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Nom complet *</label>
              <input type="text" placeholder="Ahmed Ben Ali" value={form.nom} onChange={e => setForm(p => ({ ...p, nom: e.target.value }))} style={is} className={ic} /></div>
            <div><label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Email *</label>
              <input type="email" placeholder="ahmed@email.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} style={is} className={ic} /></div>
            <div><label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Téléphone</label>
              <input type="tel" placeholder="+216 XX XXX XXX" value={form.telephone} onChange={e => setForm(p => ({ ...p, telephone: e.target.value }))} style={is} className={ic} /></div>
            <div><label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Mot de passe *</label>
              <input type="password" placeholder="Minimum 6 caractères" value={form.motDePasse} onChange={e => setForm(p => ({ ...p, motDePasse: e.target.value }))} style={is} className={ic} /></div>
            <div><label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Confirmer le mot de passe *</label>
              <input type="password" placeholder="Répétez le mot de passe" value={form.confirm} onChange={e => setForm(p => ({ ...p, confirm: e.target.value }))} onKeyDown={e => e.key === "Enter" && submit()} style={is} className={ic} /></div>
            {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">⚠️ {error}</div>}
            <button onClick={submit} disabled={loading} className="w-full py-3 rounded-xl font-bold text-white text-sm disabled:opacity-50 transition bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200">
              {loading ? "Création en cours..." : "Créer mon compte →"}
            </button>
            <p className="text-center text-sm text-gray-500">Déjà un compte ?{" "}<Link href="/connexion" className="text-blue-600 font-semibold hover:underline">Se connecter</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
