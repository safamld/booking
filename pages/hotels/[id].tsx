import { GetServerSideProps } from 'next'
import { prisma } from '@/lib/prisma'
import HotelImageCarousel from '@/components/HotelImageCarousel'
import YoutubeEmbed from '@/components/YoutubeEmbed'
import Navbar from '@/components/Navbar'
import ReservationForm from '@/components/ReservationForm'
import Link from 'next/link'

export default function HotelPage({ hotel, rooms }: any) {
  const images = hotel.images ? JSON.parse(hotel.images) : [hotel.image]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <Link href="/" className="text-blue-600 hover:underline text-sm mb-4 inline-block">
          ← Retour aux hôtels
        </Link>

        <HotelImageCarousel images={images} hotelName={hotel.nom} />

        <div className="mt-6">
          <h1 className="text-3xl font-bold text-gray-900">{hotel.nom}</h1>
          <p className="text-gray-500 mt-1">{hotel.region} · {'⭐'.repeat(hotel.etoiles)}</p>
          <p className="mt-4 text-gray-700">{hotel.description}</p>
        </div>

        {hotel.videoUrl && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-3">Vidéo de l'hôtel</h2>
            <YoutubeEmbed url={hotel.videoUrl} title={hotel.nom} />
          </div>
        )}

        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Chambres disponibles</h2>
          <div className="grid gap-4">
            {rooms.map((room: any) => (
              <div key={room.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-900">{room.type}</h3>
                  <p className="text-gray-500 text-sm">{room.description}</p>
                  <p className="text-sm text-gray-500 mt-1">👥 {room.capacite} personnes</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-700">{room.prixParNuit} TND</p>
                  <p className="text-xs text-gray-400">par nuit</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <ReservationForm hotel={hotel} rooms={rooms} />
        </div>
      </div>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const hotel = await prisma.hotel.findUnique({
    where: { id: params?.id as string },
  })

  if (!hotel) return { notFound: true }

  const rooms = await prisma.room.findMany({
    where: { hotelId: hotel.id, disponibilite: true },
    orderBy: { prixParNuit: 'asc' },
  })

  return {
    props: {
      hotel: JSON.parse(JSON.stringify(hotel)),
      rooms: JSON.parse(JSON.stringify(rooms)),
    },
  }
}