import { languageModelMap } from "@/utils/languageModelMap";
import { NextRequest, NextResponse } from "next/server";
// import { OpenAI } from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, sourceLanguage, targetLanguage } = body;

    if (!text || !targetLanguage) {
      return NextResponse.json(
        { error: "Missing text or targetLanguage" },
        { status: 400 }
      );
    }

    // For paid use openAI production -enterprise api

    // const prompt = `Correct any medical terminology in this text and translate it to ${targetLanguage}. Return only the translated text. Text: "${text}"`;
    // const response = await openai.chat.completions.create({
    //   model: "gpt-3.5-turbo",
    //   messages: [
    //     {
    //       role: "user",
    //       content: prompt,
    //     },
    //   ],
    // });
    // const translatedText = response.choices[0].message?.content?.trim() || "";
    // return NextResponse.json({ translatedText });

    const key = `${sourceLanguage}-${targetLanguage}`;
    const model = languageModelMap[key];

    const response = await fetch(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: text }),
      }
    );

    if (!response.ok) {
      const text = await response.text();
      console.error("Hugging Face API error:", text);
      return NextResponse.json(
        { error: `Hugging Face API error: ${text}` },
        { status: response.status }
      );
    }
    const data = await response.json();

    // The API returns array of translations
    const translatedText = data[0]?.translation_text || "Translation failed";

    return NextResponse.json({ translatedText });
  } catch (error: unknown) {
    console.error(error);
    return NextResponse.json(
      { error: `Hugging Face API error: ${error}` },
      { status: 500 }
    );
  }
}
