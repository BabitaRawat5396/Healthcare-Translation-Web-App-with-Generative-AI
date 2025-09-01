import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { text, sourceLanguage, targetLanguage } = await req.json();

    if (!text || !targetLanguage) {
      return NextResponse.json(
        { error: "Missing text or targetLanguage" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o",
          prompt: `
  You are a medical translator. Translate the following text from ${sourceLanguage} to ${targetLanguage}.
  Ensure that all medical terminology is accurate and clear for patients and healthcare providers.
  Text: "${text}"
`,
          max_tokens: 500,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: error }, { status: response.status });
    }

    const data = await response.json();
    const translatedText = data.choices[0]?.text.trim() || "Translation failed";

    return NextResponse.json({ translatedText });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: `OpenRouter API error: ${error}` },
      { status: 500 }
    );
  }
}
