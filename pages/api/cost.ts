import type { NextApiRequest, NextApiResponse } from "next";

// Mock cost estimate API
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // In production, use real data or a third-party API
  res.status(200).json({
    hotel: "$100/night",
    food: "$30/day",
    attractions: "$20/day",
    transport: "$15/day",
    total: "$165/day (estimate)"
  });
}
