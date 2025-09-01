import { useEffect, useRef, useState } from "react";

export const useSpeechRecognition = ({
  inputLanguage,
  outputLanguage,
  onTranscript,
  onFinalTranscript,
}: SpeechRecognitionHook) => {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    //When the page loads (or when language changes), it sets up the speech recognition system.
    const SpeechRecognitionConstructor =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionConstructor) return;

    const recog: SpeechRecognition = new SpeechRecognitionConstructor();
    //Recognition ends right after you stop talking.
    recog.continuous = false;

    recog.interimResults = true;
    recog.lang = inputLanguage;

    //While speaking, it shows interim results (like typing live).
    recog.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      onTranscript(transcript);

      //When the speech ends (isFinal), it calls the translateText function to get the translation.
      const isFinal = Array.from(event.results).some((r) => r.isFinal);
      if (isFinal) onFinalTranscript(transcript);
    };

    recog.onend = () => setListening(false);
    recognitionRef.current = recog;
    // eslint-disable-next-line
  }, [inputLanguage, outputLanguage]);

  const toggleListening = () => {
    if (!inputLanguage) {
      alert("Please select an input language");
      return;
    }
    if (!outputLanguage) {
      alert("Please select an output language");
      return;
    }
    if (!recognitionRef.current) return;
    if (listening) recognitionRef.current.stop();
    else recognitionRef.current.start();
    setListening(!listening);
  };

  return { listening, toggleListening };
};
