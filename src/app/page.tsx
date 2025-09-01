"use client";
import { useState } from "react";
import { languages } from "@/utils/langaugeMap";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import translateText from "@/utils/translateText";
import { LanguageSelector } from "@/components/LanguageSelector";
import { TranscriptBox } from "@/components/TranscriptBox";
import { ActionButton } from "@/components/ActionButton";

export default function Home() {
  const [inputLanguage, setInputLanguage] = useState("en");
  const [outputLanguage, setOutputLanguage] = useState("");
  const [originalText, setOriginalText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const { speak } = useTextToSpeech();

  const { listening, toggleListening } = useSpeechRecognition({
    inputLanguage,
    outputLanguage,
    onTranscript: setOriginalText,
    onFinalTranscript: async (text) => {
      try {
        setLoading(true);
        const translated = await translateText({
          text,
          inputLanguage,
          outputLanguage,
        });
        setTranslatedText(translated);
      } catch (err) {
        console.error("Translation error:", err);
        setTranslatedText("Translation failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex flex-col items-center p-4 gap-5 md:px-20 md:py-10">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Healthcare VoiceAssist
      </h1>

      {/* Language Selection */}
      <div className="w-full flex flex-col space-y-4 mb-6 sm:flex-row sm:justify-evenly sm:gap-5">
        <LanguageSelector
          value={inputLanguage}
          onChange={setInputLanguage}
          options={languages}
          placeholder="Select Input Language"
        />
        <LanguageSelector
          value={outputLanguage}
          onChange={setOutputLanguage}
          options={languages}
          placeholder="Select Output Language"
        />
      </div>

      {/* Transcript Display */}
      <div className="w-full flex flex-col space-y-4 mb-6 sm:flex-row sm:justify-evenly sm:gap-5">
        <TranscriptBox
          value={originalText}
          onChange={setOriginalText}
          placeholder="Original Transcript"
        />
        <TranscriptBox
          value={loading ? "Translating..." : translatedText}
          placeholder="Translated Transcript"
          readOnly
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col items-center justify-center w-full gap-2 sm:flex-row">
        <ActionButton onClick={() => toggleListening()}>
          {listening ? "Stop Speaking 🎤" : "Start Speaking 🎤"}
        </ActionButton>
        <ActionButton onClick={() => speak(translatedText, outputLanguage)}>
          Listen To Translation
        </ActionButton>
      </div>
    </div>
  );
}
