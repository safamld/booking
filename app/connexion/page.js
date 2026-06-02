'use client';
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ConnexionPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", motDePasse: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError(null);
    if (!form.email || !form.motDePasse) return setError("Veuillez remplir tous les champs.");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/connexion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || "Email ou mot de passe incorrect.");

      localStorage.setItem("tunstay_user", JSON.stringify(data.user));
      router.push("/?connecte=1");
      router.refresh();
    } catch {
      setError("Erreur serveur. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-cyan-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-4xl">🌴</span>
            <span className="text-2xl font-black"><span className="text-amber-500">Tun</span><span className="text-blue-700">Stay</span></span>
          </Link>
          <p className="text-gray-500 text-sm mt-2">Connectez-vous à votre compte</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Se connecter</h2>

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Email *</label>
              <input type="email" placeholder="ahmed@email.com"
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                style={{ backgroundColor: "#fff", color: "#111" }}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Mot de passe *</label>
              <input type="password" placeholder="Votre mot de passe"
                value={form.motDePasse} onChange={e => setForm(p => ({ ...p, motDePasse: e.target.value }))}
                onKeyDown={e => e.key === "Enter" && submit()}
                style={{ backgroundColor: "#fff", color: "#111" }}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
                ⚠️ {error}
              </div>
            )}

            <button onClick={submit} disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white text-sm disabled:opacity-50 transition bg-blue-600 hover:bg-blue-700 shadow-md">
              {loading ? "Connexion..." : "Se connecter →"}
            </button>

            <p className="text-center text-sm text-gray-500">
              Pas encore de compte ?{" "}
              <Link href="/inscription" className="text-blue-600 font-semibold hover:underline">S'inscrire</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
