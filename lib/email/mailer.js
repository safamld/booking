import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function envoyerConfirmationReservation(reservation) {
  const { user, room, dateDebut, dateFin, prixTotal, nbVoyageurs, id } = reservation;
  const hotel = room.hotel;

  const debut = new Date(dateDebut).toLocaleDateString("fr-TN", {
    day: "2-digit", month: "long", year: "numeric",
  });
  const fin = new Date(dateFin).toLocaleDateString("fr-TN", {
    day: "2-digit", month: "long", year: "numeric",
  });
  const nuits = Math.ceil(
    (new Date(dateFin) - new Date(dateDebut)) / (1000 * 60 * 60 * 24)
  );

  const typeEtablissement = hotel.type === "maison_dhote" ? "Maison d'hôte" : "Hôtel";

  const html = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f4f6f9;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:600px;margin:30px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
    
    <!-- Header -->
    <div style="background:linear-gradient(135deg,#f59e0b,#d97706);padding:32px 24px;text-align:center;">
      <div style="font-size:36px;margin-bottom:8px;">🌴</div>
      <h1 style="color:#fff;margin:0;font-size:24px;font-weight:800;">TunisieBooking</h1>
      <p style="color:rgba(255,255,255,0.85);margin:6px 0 0;font-size:14px;">Confirmation de réservation</p>
    </div>

    <!-- Body -->
    <div style="padding:32px 24px;">
      <h2 style="color:#1f2937;font-size:20px;margin:0 0 8px;">Bonjour ${user.nom} 👋</h2>
      <p style="color:#6b7280;font-size:15px;line-height:1.6;margin:0 0 24px;">
        Votre réservation a bien été reçue. Voici le récapitulatif :
      </p>

      <!-- Carte réservation -->
      <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:20px;margin-bottom:24px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="font-size:28px;">🏨</div>
          <div>
            <div style="font-weight:700;color:#1f2937;font-size:16px;">${hotel.nom}</div>
            <div style="color:#f59e0b;font-size:13px;font-weight:600;">${typeEtablissement} · ${hotel.region}</div>
          </div>
        </div>
        
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:8px 0;color:#6b7280;font-size:14px;">🛏️ Chambre</td>
            <td style="padding:8px 0;font-weight:600;color:#1f2937;font-size:14px;text-align:right;">${room.type}</td>
          </tr>
          <tr style="border-top:1px solid #fde68a;">
            <td style="padding:8px 0;color:#6b7280;font-size:14px;">📅 Arrivée</td>
            <td style="padding:8px 0;font-weight:600;color:#1f2937;font-size:14px;text-align:right;">${debut}</td>
          </tr>
          <tr style="border-top:1px solid #fde68a;">
            <td style="padding:8px 0;color:#6b7280;font-size:14px;">📅 Départ</td>
            <td style="padding:8px 0;font-weight:600;color:#1f2937;font-size:14px;text-align:right;">${fin}</td>
          </tr>
          <tr style="border-top:1px solid #fde68a;">
            <td style="padding:8px 0;color:#6b7280;font-size:14px;">🌙 Durée</td>
            <td style="padding:8px 0;font-weight:600;color:#1f2937;font-size:14px;text-align:right;">${nuits} nuit${nuits > 1 ? "s" : ""}</td>
          </tr>
          <tr style="border-top:1px solid #fde68a;">
            <td style="padding:8px 0;color:#6b7280;font-size:14px;">👥 Voyageurs</td>
            <td style="padding:8px 0;font-weight:600;color:#1f2937;font-size:14px;text-align:right;">${nbVoyageurs}</td>
          </tr>
          <tr style="border-top:2px solid #f59e0b;">
            <td style="padding:12px 0;color:#1f2937;font-size:15px;font-weight:700;">💰 Total</td>
            <td style="padding:12px 0;font-weight:800;color:#f59e0b;font-size:18px;text-align:right;">${prixTotal.toLocaleString("fr-TN")} DT</td>
          </tr>
        </table>
      </div>

      <!-- Référence -->
      <div style="background:#f9fafb;border-radius:8px;padding:12px 16px;margin-bottom:24px;text-align:center;">
        <span style="color:#6b7280;font-size:13px;">Référence de réservation : </span>
        <span style="color:#1f2937;font-weight:700;font-size:13px;font-family:monospace;">${id.slice(-8).toUpperCase()}</span>
      </div>

      <!-- Statut -->
      <div style="background:#fef3c7;border-left:4px solid #f59e0b;padding:12px 16px;border-radius:0 8px 8px 0;margin-bottom:24px;">
        <p style="margin:0;color:#92400e;font-size:14px;">
          ⏳ Votre réservation est <strong>en attente de confirmation</strong>. 
          Vous recevrez un email dès validation par notre équipe.
        </p>
      </div>

      <p style="color:#6b7280;font-size:14px;line-height:1.6;">
        Pour toute question, contactez-nous au <strong>+216 71 000 000</strong> 
        ou répondez à cet email.
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;padding:20px 24px;text-align:center;border-top:1px solid #e5e7eb;">
      <p style="color:#9ca3af;font-size:12px;margin:0;">
        © ${new Date().getFullYear()} TunisieBooking — Prix en Dinars Tunisiens (DT)
      </p>
    </div>
  </div>
</body>
</html>`;

  await transporter.sendMail({
    from: `"TunisieBooking" <${process.env.SMTP_USER}>`,
    to: user.email,
    subject: `✅ Réservation reçue — ${hotel.nom} (${debut} → ${fin})`,
    html,
  });
}