import { NextResponse } from "next/server";
import { crawlFurniture } from "@/lib/crawler";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { force } = await req.json().catch(() => ({ force: false }));

    let discoveredItems = null;

    if (process.env.GEMINI_API_KEY) {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `You are XestCraft AI's discovery engine.
      Act as a crawler that found new high-quality furniture on open-source platforms.
      Generate a JSON array of 3-5 furniture items.
      Each item must have: "name", "category", and "image" (use a realistic Unsplash URL like https://images.unsplash.com/photo-XXXX?auto=format&fit=crop&q=80&w=800).
      Categories should be one of: sofas, chairs, tables, beds, storage, office, lighting, decor.
      Only return the JSON array.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      try {
        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            discoveredItems = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        console.error("Failed to parse AI discovery result:", e);
      }
    }

    const result = await crawlFurniture(force, discoveredItems);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Failed to run AI crawler" }, { status: 500 });
  }
}
