import { getServerSession } from "next-auth";
import { authOptions } from "./auth/[...nextauth]";
import { NextApiRequest, NextApiResponse } from "next";
import OpenAI from "openai";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getServerSession(req, res, authOptions);
  if (!session) return res.status(401).json({ error: "Unauthorized" });

  const { destination, days, budget } = req.body;
  if (!destination || !days || !budget) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const prompt = `Plan a ${days}-day trip to ${destination} with a budget of ${budget} USD. Include activities and dining suggestions.`;

  try {
    const aiResponse = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
    });
    res.status(200).json({ plan: aiResponse.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: "AI service error" });
  }
}
