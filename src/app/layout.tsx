import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Healthcare Translator",
  description:
    "Healthcare Translation Web App powered by Generative AI. Instantly translate medical conversations, patient instructions, and healthcare documents across multiple languages. Designed for accuracy, privacy, and accessibility in medical communication.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center">
        {children}
      </body>
    </html>
  );
}
