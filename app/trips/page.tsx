import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { PrismaClient } from "@prisma/client";
import { authOptions } from "../../pages/api/auth/[...nextauth]";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function TripsDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const trips = await prisma.trip.findMany({
    where: {
      OR: [
        { ownerId: session.user.id },
        { collaborators: { has: session.user.email } },
      ],
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">My Trips</h1>
      <Link href="/plan" className="mb-4 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">+ New Trip</Link>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
        {trips.map((trip: any) => (
          <li key={trip.id} className="py-4 flex flex-col gap-1">
            <Link href={`/trips/${trip.id}`} className="font-semibold text-blue-600 hover:underline">{trip.title}</Link>
            <div className="text-xs text-gray-400">Last updated: {new Date(trip.updatedAt).toLocaleString()}</div>
            <div className="text-xs text-gray-400">Share: <Link href={`/trip/${trip.shareId}`} className="underline">/trip/{trip.shareId}</Link></div>
          </li>
        ))}
      </ul>
    </div>
  );
}
