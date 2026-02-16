import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { prompt, type } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        content: "I'm your XestCraft AI assistant. (Demo Mode: API key not configured). For a real project, I would analyze your space and suggest the best furniture layout based on your preferences.",
        suggestions: ["Modern Minimalist", "Industrial Loft", "Ergonomic Home Office"]
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const systemPrompt = `You are XestCraft AI, an expert interior design and furniture manufacturing assistant for 3F Interior Design & Furniture.
    Your goal is to provide professional, functional, and aesthetically pleasing design advice.
    Focus on ergonomics, space optimization, and multi-functional furniture.
    Current task: ${type === 'chat' ? 'Respond to customer inquiry' : 'Generate design concept'}.`;

    const result = await model.generateContent([systemPrompt, prompt]);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ content: text });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to generate design advice" }, { status: 500 });
  }
}
