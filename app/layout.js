import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TunStay — Hôtels & Maisons d'hôtes en Tunisie",
  description: "Réservez votre hébergement en Tunisie au meilleur prix en Dinars Tunisiens. Djerba, Sousse, Hammamet, Tunis...",
  keywords: "hôtel Tunisie, réservation, Djerba, Sousse, Hammamet, DT, TunStay",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}