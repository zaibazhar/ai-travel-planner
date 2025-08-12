import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth/[...nextauth]";
import { PrismaClient } from "@prisma/client";
import { nanoid } from "nanoid";
import { pusher } from "../../lib/pusher";

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, authOptions);
  if (!session) return res.status(401).json({ error: "Unauthorized" });

  if (req.method === "POST") {
    const { title, plan, collaborators } = req.body;
    if (!title || !plan) return res.status(400).json({ error: "Missing fields" });
    const trip = await prisma.trip.create({
      data: {
        title,
        plan,
        ownerId: session.user.id,
        collaborators: collaborators || [],
        shareId: nanoid(10),
      },
    });
    return res.status(200).json(trip);
  }

  if (req.method === "GET") {
    const { shareId, id } = req.query;
    if (shareId) {
      const trip = await prisma.trip.findUnique({ where: { shareId: String(shareId) } });
      if (!trip) return res.status(404).json({ error: "Not found" });
      return res.status(200).json(trip);
    }
    if (id) {
      const trip = await prisma.trip.findUnique({ where: { id: String(id) } });
      if (!trip) return res.status(404).json({ error: "Not found" });
      return res.status(200).json(trip);
    }
    return res.status(400).json({ error: "Missing shareId or id" });
  }

  if (req.method === "PUT") {
    const { id, plan, collaborators } = req.body;
    if (!id) return res.status(400).json({ error: "Missing id" });
    const trip = await prisma.trip.update({
      where: { id },
      data: {
        plan,
        collaborators: collaborators || [],
      },
    });
    // Broadcast update to all collaborators
    await pusher.trigger(`trip-${id}`, "plan-update", { plan });
    return res.status(200).json(trip);
  }

  res.status(405).end();
}
