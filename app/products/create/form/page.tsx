"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Briefcase, ChevronDown, ChevronUp } from "lucide-react";

export default function CreateProductFormPage() {
  const router = useRouter();
  
  // États pour gérer les champs du formulaire
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [promoPrice, setPromoPrice] = useState("");

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      
      {/* =========================================
          EN-TÊTE DU FORMULAIRE
      ========================================= */}
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center shrink-0">
          <Briefcase size={24} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Créer un produit de service</h1>
          <p className="text-sm text-slate-500 mt-1">
            Prestations sur mesure, travaux à la demande : définissez votre offre et recevez des commandes.
          </p>
        </div>
      </div>

      {/* =========================================
          BARRE DE PROGRESSION (4 étapes)
      ========================================= */}
      <div className="flex gap-2 mb-10">
        <div className="h-1.5 flex-1 bg-slate-900 rounded-full"></div>
        <div className="h-1.5 flex-1 bg-gray-200 rounded-full"></div>
        <div className="h-1.5 flex-1 bg-gray-200 rounded-full"></div>
        <div className="h-1.5 flex-1 bg-gray-200 rounded-full"></div>
      </div>

      {/* =========================================
          FORMULAIRE
      ========================================= */}
      <div className="space-y-6">
        
        <h2 className="text-2xl font-serif font-bold text-slate-900 mb-6">
          Détails du produit
        </h2>

        {/* Champ Nom */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Nom du produit <span className="text-red-500">*</span></label>
          <input 
            type="text" 
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Ex: Guide complet Facebook Ads 2025" 
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all"
          />
        </div>

        {/* Champ Description (Optionnel, vide sur la capture mais souvent présent) */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Description courte</label>
          <input 
            type="text" 
            placeholder="Décrivez votre produit en quelques mots..." 
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all"
          />
        </div>

        {/* Champ Modèle de tarification */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-slate-700">Modèle de tarification <span className="text-red-500">*</span></label>
          <div className="relative">
            <select className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all cursor-pointer">
              <option>Paiement unique</option>
              <option>Abonnement mensuel</option>
              <option>Paiement libre</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Champs Prix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Prix normal */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Prix <span className="text-red-500">*</span></label>
            <div className="flex relative">
              <div className="absolute inset-y-0 left-0 flex items-center px-3 bg-gray-50 border-r border-gray-300 rounded-l-lg">
                <span className="text-xs font-semibold text-gray-500">CDF</span>
              </div>
              <input 
                type="number" 
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full pl-16 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all"
              />
              <div className="absolute inset-y-0 right-0 flex flex-col justify-center px-2 cursor-pointer">
                <ChevronUp size={12} className="text-gray-400 hover:text-slate-700" />
                <ChevronDown size={12} className="text-gray-400 hover:text-slate-700" />
              </div>
            </div>
          </div>

          {/* Prix promo */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-slate-700">Prix promotionnel</label>
            <div className="flex relative">
              <div className="absolute inset-y-0 left-0 flex items-center px-3 bg-gray-50 border-r border-gray-300 rounded-l-lg">
                <span className="text-xs font-semibold text-gray-500">CDF</span>
              </div>
              <input 
                type="number" 
                value={promoPrice}
                onChange={(e) => setPromoPrice(e.target.value)}
                className="w-full pl-16 pr-10 py-2.5 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all"
              />
              <div className="absolute inset-y-0 right-0 flex flex-col justify-center px-2 cursor-pointer">
                <ChevronUp size={12} className="text-gray-400 hover:text-slate-700" />
                <ChevronDown size={12} className="text-gray-400 hover:text-slate-700" />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* =========================================
          BOUTONS D'ACTION
      ========================================= */}
      <div className="flex items-center justify-end gap-3 mt-12 pt-6 border-t border-gray-100">
        <button 
          onClick={() => router.push('/products/create')} // Retour à la page de sélection
          className="px-6 py-2.5 bg-white border border-gray-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          Annuler
        </button>
        <button 
          onClick={() => alert("Formulaire validé ! (Simulation pour la Phase 1)")} 
          className="px-8 py-2.5 bg-[#FFC107] hover:bg-[#e0a800] text-black rounded-lg text-sm font-semibold transition-colors shadow-sm"
        >
          Continuer
        </button>
      </div>

    </div>
  );
}