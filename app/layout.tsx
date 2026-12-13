import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KlodelWork - Vendez vos produits numériques",
  description: "La plateforme tout-en-un pour créer votre boutique.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex font-sans bg-[#f9fafb] overflow-x-hidden">
        {/* Sidebar visible sur PC */}
        <Sidebar />

        {/* Contenu principal */}
        <div className="flex-1 md:ml-64 flex flex-col min-h-screen pb-20 md:pb-0">
          <Header />
          <main className="flex-1 p-4 md:p-8 max-w-6xl mx-auto w-full pb-10">
            {children}
          </main>
        </div>

        {/* Menu en bas visible sur Mobile */}
        <BottomNav />
      </body>
    </html>
  );
}