export const useTextToSpeech = () => {
  const speak = (text: string, lang: string) => {
    if (!text) return;
    if (typeof window === "undefined") return;
    const synth = window.speechSynthesis;
    if (!synth) return alert("Speech Synthesis not supported");

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    synth.speak(utterance);
  };
  return { speak };
};
