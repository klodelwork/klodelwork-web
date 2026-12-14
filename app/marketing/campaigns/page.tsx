"use client";

import { useState } from "react";
import { 
  Search, 
  Calendar, 
  ChevronDown, 
  Crosshair, 
  Copy, 
  MoreHorizontal, 
  ChevronLeft, 
  ChevronRight,
  Check
} from "lucide-react";

export default function CampaignsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Données fictives pour simuler le tableau
  const campaigns = [
    {
      id: "1",
      code: "SC66J9I5AF",
      name: "Campagne Trade",
      date: "sam. 24 oct. 2026 21:25",
    }
  ];

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(code);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      
      {/* =========================================
          BARRE D'OUTILS (Recherche + Date + Bouton)
      ========================================= */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        
        {/* Barre de recherche */}
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher" 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all"
          />
        </div>

        {/* Sélecteur de date */}
        <div className="relative w-full sm:w-56 shrink-0">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Calendar size={16} className="text-gray-400" />
          </div>
          <select className="w-full pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-slate-600 appearance-none focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:border-transparent transition-all cursor-pointer">
            <option value="">Toutes les dates</option>
            <option value="today">Aujourd'hui</option>
            <option value="week">7 derniers jours</option>
            <option value="month">Ce mois-ci</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>

        {/* Bouton Créer une campagne */}
        <button className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Crosshair size={18} /> Créer une campagne
        </button>
      </div>

      {/* =========================================
          TABLEAU DES CAMPAGNES
      ========================================= */}
      <div className="bg-white rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-xs font-medium text-slate-500">
                <th className="py-4 px-4">Code de suivi</th>
                <th className="py-4 px-4">Nom</th>
                <th className="py-4 px-4">Date d'ajout</th>
                <th className="py-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                  
                  {/* Code de suivi avec bouton copier */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleCopy(campaign.code)}
                        className="p-1.5 text-gray-400 hover:text-slate-700 hover:bg-gray-100 rounded transition-colors relative"
                        title="Copier le code"
                      >
                        {copiedId === campaign.code ? (
                          <Check size={14} className="text-green-600" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                      <span className="text-sm font-medium text-slate-700 font-mono">
                        {campaign.code}
                      </span>
                    </div>
                  </td>

                  {/* Nom */}
                  <td className="py-4 px-4 text-sm text-slate-900 font-medium">
                    {campaign.name}
                  </td>

                  {/* Date */}
                  <td className="py-4 px-4 text-sm text-slate-600">
                    {campaign.date}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-slate-700 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center py-6">
          <div className="flex items-center gap-4">
            <button className="p-1 text-gray-300 hover:text-slate-700 disabled:opacity-50 transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button className="p-1 text-gray-300 hover:text-slate-700 disabled:opacity-50 transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}