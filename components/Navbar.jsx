'use client';
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("tunstay_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  function deconnexion() {
    localStorage.removeItem("tunstay_user");
    setUser(null);
    router.push("/");
  }

  const navLinks = (
    <>
      <Link href="/" className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition">Accueil</Link>
      <Link href="/hotels" className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition">🏨 Hôtels</Link>
      <Link href="/maisons-dhotes" className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition">🏡 Maisons d'hôtes</Link>
      <Link href="/offres" className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition">🔥 Offres</Link>
    </>
  );

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5">
          <span className="text-2xl">🌴</span>
          <span className="text-xl font-black tracking-tight">
            <span className="text-amber-500">Tun</span>
            <span className="text-blue-700">Stay</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 text-sm font-medium">
          {navLinks}
          <div className="w-px h-5 bg-gray-200 mx-2"></div>
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/mes-reservations" className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 font-medium transition">
                📋 Mes réservations
              </Link>
              <span className="px-3 py-2 text-sm text-gray-700 font-medium">
                👤 {user.nom?.split(" ")[0]}
              </span>
              <button
                onClick={deconnexion}
                className="px-4 py-2 rounded-xl text-red-600 hover:bg-red-50 font-semibold transition text-sm"
              >
                🚪 Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/connexion" className="px-4 py-2 rounded-xl text-gray-600 hover:bg-gray-50 font-semibold transition">
                Se connecter
              </Link>
              <Link href="/inscription" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition shadow-sm">
                ✨ S'inscrire
              </Link>
            </div>
          )}
          <a href="tel:+21671000000"
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl font-semibold transition shadow-sm ml-2">
            📞 +216 71 000 000
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-600 text-xl transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-1 text-sm font-medium">
          {navLinks}
          <div className="border-t border-gray-100 mt-2 pt-2">
            {user ? (
              <>
                <Link href="/mes-reservations" className="block px-4 py-2 text-gray-700 hover:text-blue-600">
                  📋 Mes réservations
                </Link>
                <span className="block px-4 py-2 text-gray-700">👤 {user.nom}</span>
                <button onClick={deconnexion} className="w-full text-left px-4 py-2 text-red-600 font-semibold">
                  🚪 Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link href="/connexion" className="block px-4 py-2 text-gray-600">Se connecter</Link>
                <Link href="/inscription" className="block px-4 py-2 text-blue-600 font-semibold">✨ S'inscrire</Link>
              </>
            )}
          </div>
          <a href="tel:+21671000000" className="px-3 py-2 text-amber-600 font-bold">📞 +216 71 000 000</a>
        </div>
      )}
    </nav>
  );
}