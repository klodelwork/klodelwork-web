import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Police pour le texte normal
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Police pour les titres (le côté premium, comme le logo)
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KlodelWork - Vendez vos produits numériques",
  description: "La plateforme tout-en-un pour créer votre boutique, automatiser vos livraisons et encaisser via Mobile Money ou Carte Bancaire.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-[#f9fafb]">
        {children}
      </body>
    </html>
  );
}