"use client";

import { useEffect, useRef, useState } from "react";
import { languages } from "@/utils/langaugeMap";

export default function Home() {
  const [inputLanguage, setInputLanguage] = useState("en");
  const [outputLanguage, setOutputLanguage] = useState("");
  const [originalText, setOriginalText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const translateText = async (
    text: string,
    sourceLanguage: string,
    targetLanguage: string
  ) => {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, sourceLanguage, targetLanguage }),
    });

    const data = await res.json();
    return data.translatedText;
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognitionConstructor =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      if (!SpeechRecognitionConstructor) return;

      const recog: SpeechRecognition = new SpeechRecognitionConstructor();

      recog.continuous = false;
      recog.interimResults = true;
      recog.lang = inputLanguage;

      recog.onresult = async (event: SpeechRecognitionEvent) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setOriginalText(transcript);

        // implementing this because for each transcripts the Api will get called
        const isFinal = Array.from(event.results).some((r) => r.isFinal);

        if (isFinal) {
          try {
            const translated = await translateText(
              transcript,
              inputLanguage,
              outputLanguage
            );
            setTranslatedText(translated);
          } catch (err) {
            console.error("Translation error:", err);
          }
        }
      };

      recog.onend = () => setListening(false);

      recognitionRef.current = recog;
    }
    // each time langauge changes recog.lang will be updated
  }, [inputLanguage, outputLanguage]);

  const handleSpeechRecognition = () => {
    if (!outputLanguage) {
      alert("Please select an output language");
      return;
    }
    if (!recognitionRef) return;
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
    } else {
      recognitionRef.current?.start();
      setListening(true);
    }
  };

  const handleTextToSpeech = () => {
    if (!translatedText) {
      alert("Please translate the text first");
      return;
    }
    // Placeholder: Integrate Text-to-Speech for translatedText
    if (typeof window === "undefined") return;

    const synth = window.speechSynthesis;
    if (!synth) {
      alert("Speech Synthesis not supported in this browser");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(translatedText);
    utterance.lang = outputLanguage;
    synth.speak(utterance);
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 text-black flex flex-col items-center p-4 gap-5 md:px-20 md:py-10 ">
      {/* App Name */}
      <h1 className="text-2xl font-bold mb-6 text-center">
        Healthcare VoiceAssist
      </h1>

      <div className="flex flex-col items-center justify-center w-full gap-2 ">
        {/* Language Selection */}
        <div className="w-full flex flex-col space-y-4 mb-6 sm:flex-row sm:justify-evenly sm:gap-5">
          <select
            value={inputLanguage}
            onChange={(e) => setInputLanguage(e.target.value)}
            className="p-3 rounded border border-gray-300 sm:w-full sm:h-14"
          >
            <option value="en">English</option>
          </select>

          <select
            value={outputLanguage}
            onChange={(e) => setOutputLanguage(e.target.value)}
            className="p-3 rounded border border-gray-300 sm:w-full sm:h-14"
          >
            <option value="">Select Output Language</option>
            {languages.map((language) => (
              <option key={language.code} value={language.code}>
                {language.name}
              </option>
            ))}
          </select>
        </div>

        {/* Dual Transcript Display */}
        <div className="w-full flex flex-col space-y-4 mb-6 sm:flex-row sm:justify-evenly sm:gap-5">
          <textarea
            placeholder="Original Transcript"
            value={originalText}
            onChange={(e) => setOriginalText(e.target.value)}
            className="p-3 rounded border border-gray-300 h-32 resize-none sm:w-full sm:h-44 md:h-56"
          ></textarea>

          <textarea
            placeholder="Translated Transcript"
            value={translatedText}
            readOnly
            className="p-3 rounded border border-gray-300 h-32 resize-none bg-gray-100 sm:w-full sm:h-44 md:h-56"
          ></textarea>
        </div>
        <div className="flex flex-col items-center justify-center w-full gap-2 sm:flex-row">
          {/* Mic Button */}
          <button
            onClick={handleSpeechRecognition}
            className="bg-blue-500 text-white p-3 rounded  w-full cursor-pointer"
          >
            {listening ? "Stop Speaking" : "Start Speaking"} 🎤
          </button>
          {/* Speak Button */}
          <button
            onClick={handleTextToSpeech}
            className="bg-blue-500 text-white p-3 rounded w-full md:w-xl cursor-pointer"
          >
            Listen To Translation
          </button>
        </div>
      </div>
    </div>
  );
}
