import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pashu Swasthya Monitor — Livestock Health AI",
  description: "AI-powered livestock health analysis for Indian farmers. Upload a photo to get instant veterinary advice.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body className="antialiased">{children}</body>
    </html>
  );
}