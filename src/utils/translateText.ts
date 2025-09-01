export default async function translateText({
  text,
  inputLanguage,
  outputLanguage,
}: TranslateParams) {
  const res = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      sourceLanguage: inputLanguage,
      targetLanguage: outputLanguage,
    }),
  });

  if (!res.ok) {
    throw new Error("Translation API request failed");
  }

  const data = await res.json();
  return data.translatedText as string;
}
