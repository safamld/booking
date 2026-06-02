import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const hotels = [
  // ─── HAMMAMET ───────────────────────────────────────────────
  {
    nom: "Hasdrubal Thalassa & Spa",
    type: "hotel",
    region: "Hammamet",
    etoiles: 5,
    note: 8.9,
    description: "Resort luxueux en bord de mer avec spa de renommée internationale.",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Route Touristique, Hammamet Nord",
  },
  {
    nom: "Riu Palace Hammamet",
    type: "hotel",
    region: "Hammamet",
    etoiles: 5,
    note: 8.5,
    description: "Hôtel all-inclusive avec plage privée et animations.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Hammamet Yasmine, Nabeul",
  },
  {
    nom: "Iberostar Averroes",
    type: "hotel",
    region: "Hammamet",
    etoiles: 4,
    note: 7.8,
    description: "Hôtel familial avec parc aquatique et animations enfants.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Hammamet Centre",
  },

  // ─── DJERBA ─────────────────────────────────────────────────
  {
    nom: "Radisson Blu Palace Resort Djerba",
    type: "hotel",
    region: "Djerba",
    etoiles: 5,
    note: 9.0,
    description: "Palace 5 étoiles avec vue panoramique sur la Méditerranée.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: true,
    adresse: "Zone Touristique Midoun, Djerba",
  },
  {
    nom: "Djerba Plaza Hotel & Spa",
    type: "hotel",
    region: "Djerba",
    etoiles: 4,
    note: 8.2,
    description: "Hôtel moderne avec spa et accès direct à la plage.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: false, restaurant: true, petitDej: true, animaux: false,
    adresse: "Houmt Souk, Djerba",
  },
  {
    nom: "Odyssée Resort Thalasso & Spa",
    type: "hotel",
    region: "Djerba",
    etoiles: 4,
    note: 8.0,
    description: "Resort thalasso avec soins marins et cuisine tunisienne authentique.",
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Zone Touristique, Djerba",
  },

  // ─── SOUSSE ─────────────────────────────────────────────────
  {
    nom: "Marhaba Palace Sousse",
    type: "hotel",
    region: "Sousse",
    etoiles: 5,
    note: 8.7,
    description: "Complexe hôtelier de luxe avec plage privée sur le golfe de Hammamet.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Boulevard de la Corniche, Sousse",
  },
  {
    nom: "El Mouradi Palm Marina",
    type: "hotel",
    region: "Sousse",
    etoiles: 4,
    note: 7.9,
    description: "Hôtel au bord de la marina de Port El Kantaoui.",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Port El Kantaoui, Sousse",
  },

  // ─── TUNIS ──────────────────────────────────────────────────
  {
    nom: "The Laico Tunis",
    type: "hotel",
    region: "Tunis",
    etoiles: 5,
    note: 8.4,
    description: "Hôtel d'affaires emblématique au cœur de Tunis avec vue sur le lac.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Lac de Tunis, Les Berges du Lac",
  },
  {
    nom: "Four Seasons Hotel Tunis",
    type: "hotel",
    region: "Tunis",
    etoiles: 5,
    note: 9.2,
    description: "Le summum du luxe à Tunis avec spa, piscine et gastronomie internationale.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: true,
    adresse: "Gammarth, Tunis",
  },
  {
    nom: "Hotel Majestic Tunis",
    type: "hotel",
    region: "Tunis",
    etoiles: 4,
    note: 7.6,
    description: "Hôtel historique en plein centre-ville, à deux pas de l'Avenue Bourguiba.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: false, parking: false, restaurant: true, petitDej: true, animaux: false,
    adresse: "Avenue de Paris, Tunis Centre",
  },

  // ─── TOZEUR ─────────────────────────────────────────────────
  {
    nom: "Dar Cherait Resort",
    type: "hotel",
    region: "Tozeur",
    etoiles: 4,
    note: 8.3,
    description: "Complexe muséal et hôtelier en plein désert, architecture arabo-andalouse.",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Route de Nefta, Tozeur",
  },
  {
    nom: "Pansea Tozeur",
    type: "hotel",
    region: "Tozeur",
    etoiles: 5,
    note: 8.8,
    description: "Hôtel de luxe avec vue sur les dunes et excursions dans le Sahara.",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Zone Touristique, Tozeur",
  },

  // ─── TATAOUINE ──────────────────────────────────────────────
  {
    nom: "Hotel Sangho Tataouine",
    type: "hotel",
    region: "Tataouine",
    etoiles: 3,
    note: 7.2,
    description: "Hôtel à l'architecture berbère aux portes du désert du Sahara.",
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: false, animaux: false,
    adresse: "Route de Ghomrassen, Tataouine",
  },
  {
    nom: "Ksar Hadada",
    type: "hotel",
    region: "Tataouine",
    etoiles: 3,
    note: 7.5,
    description: "Ancien grenier berbère transformé en hôtel, lieu de tournage de Star Wars.",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: false, piscine: false, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Hadada, Tataouine",
  },

  // ─── MONASTIR ───────────────────────────────────────────────
  {
    nom: "Regency Hotel & Spa Monastir",
    type: "hotel",
    region: "Monastir",
    etoiles: 4,
    note: 8.1,
    description: "Hôtel élégant à proximité du ribat historique de Monastir.",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Route de la Falaise, Monastir",
  },
  {
    nom: "El Mouradi Club Selima",
    type: "hotel",
    region: "Monastir",
    etoiles: 4,
    note: 7.8,
    description: "Club hôtelier familial avec animations et sports nautiques.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: false,
    adresse: "Skanes, Monastir",
  },

  // ─── MAISONS D'HÔTES ────────────────────────────────────────
  {
    nom: "Dar Ben Gacem",
    type: "maison_hotes",
    region: "Tunis",
    etoiles: 4,
    note: 9.1,
    description: "Authentique maison d'hôtes dans la médina de Tunis, décoration arabo-andalouse.",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: false, parking: false, restaurant: false, petitDej: true, animaux: false,
    adresse: "Médina de Tunis",
  },
  {
    nom: "Dar Dhiafa",
    type: "maison_hotes",
    region: "Djerba",
    etoiles: 4,
    note: 9.3,
    description: "Maison d'hôtes de charme dans un village traditionnel de Djerba.",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    ]),
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    wifi: true, piscine: true, parking: true, restaurant: true, petitDej: true, animaux: true,
    adresse: "Erriadh, Djerba",
  },
  {
    nom: "Dar Sabri",
    type: "maison_hotes",
    region: "Hammamet",
    etoiles: 3,
    note: 8.6,
    description: "Charmante maison d'hôtes dans la médina d'Hammamet.",
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: false, parking: false, restaurant: false, petitDej: true, animaux: false,
    adresse: "Médina de Hammamet",
  },
  {
    nom: "Dar Tozeur",
    type: "maison_hotes",
    region: "Tozeur",
    etoiles: 3,
    note: 8.4,
    description: "Maison berbère rénovée au cœur de l'oasis de Tozeur.",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: false, parking: true, restaurant: false, petitDej: true, animaux: false,
    adresse: "Oasis de Tozeur",
  },
  {
    nom: "Dar Jerba",
    type: "maison_hotes",
    region: "Djerba",
    etoiles: 3,
    note: 8.0,
    description: "Maison traditionnelle blanche et bleue face à la mer.",
    image: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
    ]),
    videoUrl: null,
    wifi: true, piscine: false, parking: false, restaurant: false, petitDej: true, animaux: true,
    adresse: "Midoun, Djerba",
  },
]

async function main() {
  console.log('🌱 Seeding database...')
  
  // Reset
  await prisma.reservation.deleteMany()
  await prisma.room.deleteMany()
  await prisma.hotel.deleteMany()
  await prisma.user.deleteMany()
  await prisma.admin.deleteMany()

  // Hôtels
  for (const hotel of hotels) {
    const created = await prisma.hotel.create({ data: hotel })
    
    // Chambres types pour chaque hôtel
    const rooms = [
      { type: "Chambre Standard", prixParNuit: hotel.etoiles * 40 + 30, capacite: 2, description: "Chambre confortable avec vue jardin", image: (JSON.parse(hotel.images) as string[])[0] },
      { type: "Chambre Supérieure", prixParNuit: hotel.etoiles * 55 + 40, capacite: 2, description: "Chambre avec vue mer ou piscine", image: (JSON.parse(hotel.images) as string[])[1] ?? (JSON.parse(hotel.images) as string[])[0] },
      { type: "Suite", prixParNuit: hotel.etoiles * 90 + 80, capacite: 4, description: "Suite spacieuse avec salon séparé", image: (JSON.parse(hotel.images) as string[])[2] ?? (JSON.parse(hotel.images) as string[])[0] },
    ]
    for (const room of rooms) {
      await prisma.room.create({ data: { ...room, hotelId: created.id } })
    }
  }

  // Admin
  await prisma.admin.create({
    data: {
      email: 'admin@booking.tn',
      motDePasse: await bcrypt.hash('admin123', 10),
      nom: 'Administrateur',
    }
  })

  // User test
  await prisma.user.create({
    data: {
      nom: 'Safaa Test',
      email: 'test@test.com',
      motDePasse: await bcrypt.hash('test123', 10),
      telephone: '+216 20 000 000',
    }
  })

  console.log(`✅ ${hotels.length} hôtels créés avec chambres, images et vidéos`)
}

main().catch(console.error).finally(() => prisma.$disconnect())