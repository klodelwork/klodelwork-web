"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Package, Share2 } from "lucide-react";
import ShareDrawer from "@/components/ShareDrawer"; // Import du tiroir

export default function CustomersPage() {
  const [isShareOpen, setIsShareOpen] = useState(false); // État pour ouvrir/fermer

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] text-center px-4">
        
        {/* Icône centrale */}
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6">
          <User size={36} className="text-slate-700" />
        </div>

        {/* Titre et description */}
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
          Obtenez vos premiers clients
        </h2>
        <p className="text-slate-500 text-sm md:text-base max-w-lg mx-auto mb-8">
          Prêt à accueillir vos premiers clients ? Créez et partagez vos produits pour commencer à les vendre. Bientôt, vous verrez cet espace se remplir de clients heureux !
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/products/create" className="flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm">
            <Package size={18} /> Ajouter un produit
          </Link>
          
          {/* Le bouton qui déclenche le tiroir */}
          <button 
            onClick={() => setIsShareOpen(true)}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            <Share2 size={18} className="text-gray-400" /> Partager votre boutique
          </button>
        </div>

      </div>

      {/* Le composant du tiroir */}
      <ShareDrawer isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
    </>
  );
}