import { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { userId } = req.query

  if (!userId || typeof userId !== 'string') {
    return res.status(400).json({ error: 'userId requis' })
  }

  if (req.method === 'GET') {
    const reservations = await prisma.reservation.findMany({
      where: { userId },
      include: {
        room: {
          include: {
            hotel: { select: { nom: true, region: true, image: true, etoiles: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    return res.status(200).json(reservations)
  }

  if (req.method === 'DELETE') {
    const { id } = req.body
    const reservation = await prisma.reservation.findUnique({ where: { id } })
    
    if (!reservation || reservation.userId !== userId) {
      return res.status(403).json({ error: 'Non autorisé' })
    }
    
   
    if (reservation.statut === 'CONFIRME') {
      return res.status(400).json({ error: 'Impossible d\'annuler une réservation confirmée' })
    }

    await prisma.reservation.update({
      where: { id },
      data: { statut: 'ANNULE' }
    })
    return res.status(200).json({ success: true })
  }

  return res.status(405).json({ error: 'Méthode non autorisée' })
}