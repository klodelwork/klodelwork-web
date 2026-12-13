"use client";

import { useState } from "react";
import { 
  Calendar, 
  Filter, 
  Info, 
  ShoppingCart, 
  Eye, 
  Users, 
  Zap,
  LayoutDashboard
} from "lucide-react";

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("Résumé");

  const tabs = [
    { name: "Résumé", icon: LayoutDashboard, color: "text-gray-500" },
    { name: "Ventes", icon: ShoppingCart, color: "text-green-500" },
    { name: "Visites", icon: Eye, color: "text-blue-500" },
    { name: "Clients", icon: Users, color: "text-cyan-500" },
    { name: "Taux de conversion", icon: Zap, color: "text-yellow-500" },
  ];

  return (
    <div className="w-full space-y-6 max-w-5xl mx-auto">
      
      {/* Barre de sélection de date */}
      <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-2.5 shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
        <div className="flex items-center gap-3 text-sm text-slate-700">
          <Calendar size={16} className="text-gray-400" />
          <span>November 13, 2026 - December 13, 2026</span>
        </div>
        <Filter size={16} className="text-gray-400" />
      </div>

      {/* Onglets de filtrage */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.name;
          const Icon = tab.icon;
          return (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                isActive
                  ? "bg-white border-gray-200 text-slate-900 shadow-sm"
                  : "bg-gray-100/50 border-transparent text-slate-500 hover:bg-gray-100"
              }`}
            >
              <Icon size={14} className={tab.color} />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* =========================================
          SECTION : VENTES
      ========================================= */}
      <div className="bg-[#f9fafb] rounded-xl p-4 md:p-6 border border-gray-100">
        <h3 className="font-semibold text-slate-900 mb-4 text-sm">Ventes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Carte 1 */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0 CDF</div>
              <div className="text-xs text-slate-500 font-medium">Total des ventes</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
          {/* Carte 2 */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0 CDF</div>
              <div className="text-xs text-slate-500 font-medium">Panier moyen</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
          {/* Carte 3 */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0</div>
              <div className="text-xs text-slate-500 font-medium">Produits vendus</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
          {/* Carte 4 */}
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0</div>
              <div className="text-xs text-slate-500 font-medium">Total des ventes</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION : VISITES
      ========================================= */}
      <div className="bg-[#f9fafb] rounded-xl p-4 md:p-6 border border-gray-100">
        <h3 className="font-semibold text-slate-900 mb-4 text-sm">Visites</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0</div>
              <div className="text-xs text-slate-500 font-medium">Nombre total de visites</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0%</div>
              <div className="text-xs text-slate-500 font-medium">Taux de conversion</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
        </div>
      </div>

      {/* =========================================
          SECTION : CLIENTS
      ========================================= */}
      <div className="bg-[#f9fafb] rounded-xl p-4 md:p-6 border border-gray-100">
        <h3 className="font-semibold text-slate-900 mb-4 text-sm">Clients</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0</div>
              <div className="text-xs text-slate-500 font-medium">Nombre total de clients</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-2xl font-bold text-slate-900 mb-1">0</div>
              <div className="text-xs text-slate-500 font-medium">Nouveaux clients</div>
            </div>
            <Info size={16} className="text-gray-300 mt-1 cursor-help" />
          </div>
        </div>
      </div>

    </div>
  );
}