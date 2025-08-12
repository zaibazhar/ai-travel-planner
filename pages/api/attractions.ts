import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { lat, lng } = req.query;
  if (!lat || !lng) return res.status(400).json({ error: "Missing lat/lng" });

  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
      {
        params: {
          location: `${lat},${lng}`,
          radius: 5000,
          type: "tourist_attraction",
          key: process.env.MAPS_API_KEY,
        },
      }
    );
    res.status(200).json(response.data.results);
  } catch (error) {
    res.status(500).json({ error: "Attractions API error" });
  }
}
