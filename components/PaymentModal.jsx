'use client';
import { useState, useEffect } from "react";

function formatCard(val) {
  return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(val) {
  return val.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");
}
function getCardType(num) {
  const n = num.replace(/\s/g, "");
  if (n.startsWith("4")) return { icon: "💳", label: "Visa", color: "#1a1f71" };
  if (n.startsWith("5")) return { icon: "🟠", label: "Mastercard", color: "#eb001b" };
  if (n.startsWith("3")) return { icon: "🔵", label: "Amex", color: "#007bc1" };
  return { icon: "💳", label: "", color: "#6366f1" };
}

export default function PaymentModal({ reservation, onSuccess, onClose }) {
  const [step, setStep] = useState("form");
  const [card, setCard] = useState({ numero: "", expiry: "", cvv: "", nom: "" });
  const [error, setError] = useState(null);
  const [focused, setFocused] = useState(null);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 10); }, []);

  const { hotel, room, dateDebut, dateFin, prixTotal, email } = reservation;
  const nuits = Math.ceil((new Date(dateFin) - new Date(dateDebut)) / 86400000);
  const cardType = getCardType(card.numero);

  useEffect(() => {
    if (step === "processing") {
      let p = 0;
      const interval = setInterval(() => {
        p += Math.random() * 18;
        if (p >= 100) { p = 100; clearInterval(interval); }
        setProgress(Math.min(p, 100));
      }, 180);
      return () => clearInterval(interval);
    }
  }, [step]);

  async function payer() {
    setError(null);
    const raw = card.numero.replace(/\s/g, "");
    if (raw.length < 16) return setError("Numéro de carte invalide.");
    if (card.expiry.length < 5) return setError("Date d'expiration invalide.");
    if (card.cvv.length < 3) return setError("CVV invalide.");
    if (!card.nom.trim()) return setError("Nom du titulaire requis.");

    setStep("processing");
    setProgress(0);

    await new Promise(r => setTimeout(r, 2800));

    try {
      const res = await fetch("/api/paiement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reservationId: reservation.id,
          methode: "CARTE",
          derniers4: raw.slice(-4),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStep("success");
      setTimeout(() => onSuccess(data.reservation), 2200);
    } catch (e) {
      setStep("form");
      setError(e.message || "Paiement refusé. Vérifiez vos informations.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(8px)",
        opacity: mounted ? 1 : 0,
        transition: "opacity 0.25s ease",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "linear-gradient(145deg, #0f1117 0%, #1a1d2e 100%)",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.15)",
          transform: mounted ? "translateY(0) scale(1)" : "translateY(24px) scale(0.96)",
          transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
          overflow: "hidden",
        }}
      >
        {/* Header gradient */}
        <div style={{
          background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 50%, #7c3aed 100%)",
          padding: "20px 24px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: "-20px", right: "-20px",
            width: "100px", height: "100px", borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
          }} />
          <div style={{
            position: "absolute", bottom: "-30px", left: "30%",
            width: "80px", height: "80px", borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
          }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "10px",
                background: "rgba(255,255,255,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "18px",
              }}>🔒</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "15px", letterSpacing: "-0.3px" }}>
                  Paiement sécurisé
                </div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px" }}>
                  Connexion SSL 256-bit
                </div>
              </div>
            </div>
            {step === "form" && (
              <button onClick={onClose} style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: "rgba(255,255,255,0.12)",
                border: "none", cursor: "pointer",
                color: "rgba(255,255,255,0.7)", fontSize: "16px",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.22)"}
                onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.12)"}
              >✕</button>
            )}
          </div>
        </div>

        {/* Récap */}
        <div style={{
          margin: "16px 20px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "14px",
          padding: "14px 16px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "14px" }}>
                🏨 {hotel?.nom}
              </div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "3px" }}>
                {room?.type} · {nuits} nuit{nuits > 1 ? "s" : ""} ·{" "}
                {new Date(dateDebut).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })} →{" "}
                {new Date(dateFin).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}
              </div>
            </div>
            <div style={{
              background: "linear-gradient(135deg, #6366f1, #7c3aed)",
              borderRadius: "10px",
              padding: "6px 12px",
              color: "#fff",
              fontWeight: 800,
              fontSize: "15px",
              whiteSpace: "nowrap",
            }}>
              {prixTotal?.toFixed(3)} <span style={{ fontSize: "11px", fontWeight: 500 }}>TND</span>
            </div>
          </div>
        </div>

        <div style={{ padding: "0 20px 20px" }}>

          {/* FORM */}
          {step === "form" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>

              {/* Card visual preview */}
              <div style={{
                background: `linear-gradient(135deg, ${cardType.color}dd, #1e1b4b)`,
                borderRadius: "14px",
                padding: "16px 18px",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                minHeight: "54px",
                transition: "background 0.4s ease",
              }}>
                <div style={{ color: "rgba(255,255,255,0.5)", fontFamily: "monospace", fontSize: "15px", letterSpacing: "3px" }}>
                  {card.numero || "•••• •••• •••• ••••"}
                </div>
                <div style={{ fontSize: "22px" }}>{cardType.icon}</div>
              </div>

              {/* Numéro */}
              <div>
                <label style={labelStyle}>Numéro de carte</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={card.numero}
                  onChange={e => setCard(p => ({ ...p, numero: formatCard(e.target.value) }))}
                  onFocus={() => setFocused("numero")}
                  onBlur={() => setFocused(null)}
                  style={inputStyle(focused === "numero")}
                />
              </div>

              {/* Expiry + CVV */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={labelStyle}>Expiration</label>
                  <input
                    type="text"
                    placeholder="MM/AA"
                    value={card.expiry}
                    onChange={e => setCard(p => ({ ...p, expiry: formatExpiry(e.target.value) }))}
                    onFocus={() => setFocused("expiry")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle(focused === "expiry")}
                  />
                </div>
                <div>
                  <label style={labelStyle}>CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={card.cvv}
                    onChange={e => setCard(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                    onFocus={() => setFocused("cvv")}
                    onBlur={() => setFocused(null)}
                    style={inputStyle(focused === "cvv")}
                  />
                </div>
              </div>

              {/* Nom */}
              <div>
                <label style={labelStyle}>Nom du titulaire</label>
                <input
                  type="text"
                  placeholder="AHMED BEN ALI"
                  value={card.nom}
                  onChange={e => setCard(p => ({ ...p, nom: e.target.value.toUpperCase() }))}
                  onFocus={() => setFocused("nom")}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle(focused === "nom"), fontFamily: "monospace", letterSpacing: "1px" }}
                />
              </div>

              {error && (
                <div style={{
                  background: "rgba(239,68,68,0.12)",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "10px",
                  padding: "11px 14px",
                  color: "#fca5a5",
                  fontSize: "13px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}>
                  ⚠️ {error}
                </div>
              )}

              <button
                onClick={payer}
                style={{
                  width: "100%",
                  padding: "15px",
                  borderRadius: "14px",
                  border: "none",
                  cursor: "pointer",
                  background: "linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "15px",
                  letterSpacing: "0.3px",
                  boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                <span>🔒</span>
                <span>Payer {prixTotal?.toFixed(3)} TND</span>
              </button>

              <div style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "11px" }}>━━━</span>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px" }}>Paiement simulé • Aucune vraie transaction</span>
                <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "11px" }}>━━━</span>
              </div>
            </div>
          )}

          {/* PROCESSING */}
          {step === "processing" && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 0", gap: "20px" }}>
              <div style={{ position: "relative", width: "72px", height: "72px" }}>
                <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(99,102,241,0.15)" strokeWidth="4" />
                  <circle cx="36" cy="36" r="30" fill="none" stroke="#6366f1" strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 30}`}
                    strokeDashoffset={`${2 * Math.PI * 30 * (1 - progress / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 0.2s ease" }}
                  />
                </svg>
                <div style={{
                  position: "absolute", inset: 0, display: "flex",
                  alignItems: "center", justifyContent: "center",
                  color: "#a5b4fc", fontSize: "13px", fontWeight: 700,
                }}>
                  {Math.round(progress)}%
                </div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "15px" }}>Traitement en cours...</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "4px" }}>
                  Vérification sécurisée de votre carte
                </div>
              </div>
              <div style={{
                display: "flex", gap: "6px",
              }}>
                {["Authentification", "Vérification", "Confirmation"].map((label, i) => (
                  <div key={i} style={{
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "11px",
                    background: progress > i * 33 ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.05)",
                    color: progress > i * 33 ? "#a5b4fc" : "rgba(255,255,255,0.3)",
                    border: `1px solid ${progress > i * 33 ? "rgba(99,102,241,0.4)" : "rgba(255,255,255,0.06)"}`,
                    transition: "all 0.4s ease",
                  }}>{label}</div>
                ))}
              </div>
            </div>
          )}

          {/* SUCCESS */}
          {step === "success" && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 0", gap: "16px" }}>
              <div style={{
                width: "72px", height: "72px", borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981, #059669)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "32px",
                boxShadow: "0 0 40px rgba(16,185,129,0.4)",
                animation: "pulse 1s ease-in-out infinite",
              }}>✓</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: "#e2e8f0", fontWeight: 700, fontSize: "18px" }}>Paiement accepté !</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginTop: "6px" }}>
                  Confirmation envoyée à<br />
                  <span style={{ color: "#a5b4fc", fontWeight: 600 }}>{email}</span>
                </div>
              </div>
              <div style={{
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
                borderRadius: "12px",
                padding: "10px 20px",
                color: "#6ee7b7",
                fontSize: "13px",
                fontWeight: 500,
              }}>
                🎉 Réservation confirmée — Bon séjour !
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      `}</style>
    </div>
  );
}

const labelStyle = {
  display: "block",
  color: "rgba(255,255,255,0.45)",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.8px",
  marginBottom: "6px",
};

const inputStyle = (focused) => ({
  width: "100%",
  background: focused ? "rgba(99,102,241,0.08)" : "rgba(255,255,255,0.04)",
  border: `1px solid ${focused ? "rgba(99,102,241,0.6)" : "rgba(255,255,255,0.08)"}`,
  borderRadius: "12px",
  padding: "12px 14px",
  color: "#f1f5f9",
  fontSize: "14px",
  outline: "none",
  transition: "all 0.2s ease",
  boxSizing: "border-box",
  fontFamily: "inherit",
  boxShadow: focused ? "0 0 0 3px rgba(99,102,241,0.15)" : "none",
});