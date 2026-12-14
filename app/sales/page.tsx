"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Package, Share2, ChevronLeft } from "lucide-react";
import ShareDrawer from "@/components/ShareDrawer";

export default function SalesPage() {
  // État pour gérer l'ouverture du tiroir de partage
  const [isShareOpen, setIsShareOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] text-center px-4">
        
        {/* Icône centrale */}
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 relative">
          <Box size={32} className="text-slate-700" />
          <div className="absolute bottom-2 right-2 bg-white rounded-full p-1 shadow-sm">
             <div className="bg-slate-700 text-white rounded-full p-1.5">
                <ChevronLeft size={12} className="-rotate-90" />
             </div>
          </div>
        </div>

        {/* Titre et description */}
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
          Suivez votre première vente
        </h2>
        <p className="text-slate-500 text-sm md:text-base max-w-md mx-auto mb-8">
          Le succès commence par le partage de vos produits avec le monde. Une fois votre première vente réalisée, vous verrez toutes vos transactions et vos revenus ici.
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Bouton Ajouter un produit (maintenant un lien vers la page de création) */}
          <Link 
            href="/products/create" 
            className="flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            <Package size={18} /> Ajouter un produit
          </Link>

          {/* Bouton Partager votre boutique (déclenche le tiroir) */}
          <button 
            onClick={() => setIsShareOpen(true)}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm"
          >
            <Share2 size={18} className="text-gray-400" /> Partager votre boutique
          </button>
        </div>

      </div>

      {/* Le tiroir de partage */}
      <ShareDrawer isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
    </>
  );
}