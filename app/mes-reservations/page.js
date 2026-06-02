'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

const statusColors = {
  EN_ATTENTE: 'bg-yellow-100 text-yellow-800',
  CONFIRME: 'bg-green-100 text-green-800',
  ANNULE: 'bg-red-100 text-red-800',
  TERMINE: 'bg-gray-100 text-gray-700',
}

const statusLabels = {
  EN_ATTENTE: 'En attente',
  CONFIRME: 'Confirmée',
  ANNULE: 'Annulée',
  TERMINE: 'Terminée',
}

export default function MesReservations() {
  const router = useRouter()
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(null)

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('tunstay_user') || 'null')
    if (!user) { router.push('/connexion'); return }

    fetch(`/api/my-bookings?userId=${user.id}`)
      .then(r => r.json())
      .then(data => { setReservations(data); setLoading(false) })
  }, [router])

  const handleCancel = async (id) => {
    if (!confirm('Annuler cette réservation ?')) return
    setCancelling(id)
    const user = JSON.parse(localStorage.getItem('tunstay_user') || 'null')
    const res = await fetch('/api/my-bookings', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, userId: user.id })
    })
    if (res.ok) {
      setReservations(prev => prev.map(r => r.id === id ? { ...r, statut: 'ANNULE' } : r))
    } else {
      const { error } = await res.json()
      alert(error)
    }
    setCancelling(null)
  }

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })

  const nights = (d1, d2) =>
    Math.round((new Date(d2).getTime() - new Date(d1).getTime()) / 86400000)

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Mes réservations</h1>
          <p className="text-gray-500 mt-1">{reservations.length} réservation(s)</p>
        </div>
        <Link href="/" className="text-blue-600 hover:underline text-sm">← Retour aux hôtels</Link>
      </div>

      {reservations.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl">
          <div className="text-5xl mb-4">🏖️</div>
          <p className="text-gray-600 text-lg">Aucune réservation pour l'instant</p>
          <Link href="/" className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Découvrir les hôtels
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reservations.map(r => (
            <div key={r.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
              <div className="relative w-full md:w-48 h-40 md:h-auto flex-shrink-0">
                <Image src={r.room.hotel.image} alt={r.room.hotel.nom} fill className="object-cover" unoptimized />
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h2 className="font-semibold text-gray-900 text-lg">{r.room.hotel.nom}</h2>
                      <p className="text-gray-500 text-sm">{r.room.hotel.region} · {r.room.type}</p>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[r.statut] || 'bg-gray-100 text-gray-700'}`}>
                      {statusLabels[r.statut] || r.statut}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                    <div><p className="text-gray-400 text-xs">Arrivée</p><p className="font-medium">{formatDate(r.dateDebut)}</p></div>
                    <div><p className="text-gray-400 text-xs">Départ</p><p className="font-medium">{formatDate(r.dateFin)}</p></div>
                    <div><p className="text-gray-400 text-xs">Durée</p><p className="font-medium">{nights(r.dateDebut, r.dateFin)} nuit(s)</p></div>
                    <div><p className="text-gray-400 text-xs">Voyageurs</p><p className="font-medium">{r.nbVoyageurs} personne(s)</p></div>
                    <div><p className="text-gray-400 text-xs">Total</p><p className="font-bold text-blue-700 text-base">{r.prixTotal.toFixed(0)} TND</p></div>
                    <div>
                      <p className="text-gray-400 text-xs">Paiement</p>
                      <p className={`font-medium text-xs ${r.paiementStatut === 'PAYE' ? 'text-green-600' : 'text-orange-500'}`}>
                        {r.paiementStatut === 'PAYE' ? '✓ Payé' : '⏳ En attente'}
                      </p>
                    </div>
                  </div>
                </div>
                {r.statut === 'EN_ATTENTE' && (
                  <div className="mt-4">
                    <button
                      onClick={() => handleCancel(r.id)}
                      disabled={cancelling === r.id}
                      className="text-sm text-red-600 hover:text-red-700 border border-red-200 hover:border-red-400 px-4 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {cancelling === r.id ? 'Annulation...' : 'Annuler'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}