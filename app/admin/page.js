import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default async function AdminPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const [hotels, reservations, users] = await Promise.all([
    prisma.hotel.findMany({ include: { rooms: true }, orderBy: { createdAt: "desc" } }),
    prisma.reservation.findMany({
      include: { user: true, room: { include: { hotel: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return <AdminDashboard hotels={hotels} reservations={reservations} users={users} session={session} />;
}