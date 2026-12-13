"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, Plus, MoreVertical, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// Données fictives pour simuler la base de données
const mockProducts = [
  {
    id: "1",
    name: "Trader les Indices Synthétiques - Le Guide Complet",
    price: "8 000 CDF",
    status: "Publié",
    date: "12 Déc 2026"
  }
];

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState("Tout");

  const tabs = [
    { name: "Tout", count: 1 },
    { name: "Brouillon", count: 0 },
    { name: "Publié", count: 1 },
  ];

  return (
    <div className="w-full space-y-6">
      
      {/* Barre d'outils (Recherche + Filtre + Bouton Ajouter) */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div className="flex items-center gap-2 w-full sm:max-w-md">
          {/* Barre de recherche */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Rechercher" 
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all"
            />
          </div>
          {/* Bouton Filtre */}
          <button className="p-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <SlidersHorizontal size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Bouton Ajouter un produit */}
        <Link href="/products/create" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} /> Ajouter un produit
        </Link>
      </div>

      {/* Onglets de filtrage */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
              activeTab === tab.name
                ? "bg-gray-100 border-gray-200 text-slate-900"
                : "bg-white border-transparent text-slate-500 hover:bg-gray-50"
            }`}
          >
            {/* Point de couleur conditionnel */}
            {tab.name === "Brouillon" && <span className="w-2 h-2 rounded-full bg-gray-400"></span>}
            {tab.name === "Publié" && <span className="w-2 h-2 rounded-full bg-green-500"></span>}
            
            {tab.name}
            
            {/* Compteur (uniquement si > 0) */}
            {tab.count > 0 && tab.name !== "Tout" && (
              <span className="ml-1 text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tableau des produits */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-slate-500">
                <th className="font-medium py-4 px-6">Produit</th>
                <th className="font-medium py-4 px-6">Prix</th>
                <th className="font-medium py-4 px-6">Statut</th>
                <th className="font-medium py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                  
                  {/* Colonne Produit */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900 text-sm line-clamp-1">{product.name}</span>
                      <span className="text-xs text-slate-400 mt-0.5">Ajouté le {product.date}</span>
                    </div>
                  </td>

                  {/* Colonne Prix */}
                  <td className="py-4 px-6 text-sm text-slate-700 font-medium">
                    {product.price}
                  </td>

                  {/* Colonne Statut */}
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium border border-green-100">
                      <CheckCircle2 size={12} /> {product.status}
                    </span>
                  </td>

                  {/* Colonne Actions */}
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 text-gray-400 hover:text-slate-700 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination (en bas) */}
        <div className="flex items-center justify-center py-4 border-t border-gray-100">
          <div className="flex items-center gap-4">
            <button className="p-1 text-gray-400 hover:text-slate-700 disabled:opacity-50 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <span className="text-sm text-gray-500">1</span>
            <button className="p-1 text-gray-400 hover:text-slate-700 disabled:opacity-50 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}