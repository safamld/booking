import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const region  = searchParams.get("region");
    const etoiles = searchParams.get("etoiles");
    const noteMin = searchParams.get("noteMin");
    const limit   = parseInt(searchParams.get("limit") ?? "20", 10);
    const page    = parseInt(searchParams.get("page")  ?? "1",  10);
    const skip    = (page - 1) * limit;

    const where = {};

    if (region) {
      where.region = { contains: region };
    }
    if (etoiles) {
      where.etoiles = parseInt(etoiles, 10);
    }
    if (noteMin) {
      where.note = { gte: parseFloat(noteMin) };
    }

    const [hotels, total] = await Promise.all([
      prisma.hotel.findMany({
        where,
        skip,
        take: limit,
        orderBy: { note: "desc" },
        include: {
          rooms: {
            where: { disponibilite: true },
            select: {
              id: true,
              type: true,
              prixParNuit: true,
              capacite: true,
            },
            orderBy: { prixParNuit: "asc" },
          },
        },
      }),
      prisma.hotel.count({ where }),
    ]);

    const hotelsAvecPrixMin = hotels.map((hotel) => {
      const prixMin =
        hotel.rooms.length > 0
          ? Math.min(...hotel.rooms.map((r) => r.prixParNuit))
          : null;
      return { ...hotel, prixMin };
    });

    return NextResponse.json({
      success: true,
      data: hotelsAvecPrixMin,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("[API /hotels] Erreur :", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur." },
      { status: 500 }
    );
  }
}