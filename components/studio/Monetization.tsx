"use client";

import { Rocket, Crown, ArrowRight } from "lucide-react";

export default function Monetization() {
  return (
    <div className="mb-10">
      <div className="mb-4">
        <h3 className="font-bold text-slate-900">Monétisation</h3>
        <p className="text-sm text-slate-500">
          Boostez votre visibilité ou passez en Mode Pro pour débloquer les outils avancés.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Boost */}
        <div className="bg-gradient-to-br from-[#5A2C86] to-[#7B3FA8] rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold mb-3">
              <Rocket size={14} /> Boost de visibilité
            </div>
            <h4 className="text-lg font-bold mb-2">Faites décoller vos ventes</h4>
            <p className="text-white/80 text-sm mb-5">
              Mettez en avant vos produits dans la Librairie et atteignez plus d'acheteurs.
              Paiement à l'acte, sans engagement.
            </p>
            <button className="bg-[#FFC107] hover:bg-[#e0a800] text-black px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors">
              Booster un produit <ArrowRight size={16} />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
        </div>

        {/* Mode Pro */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200">
          <div className="inline-flex items-center gap-1.5 bg-[#FFFBEB] px-3 py-1 rounded-full text-xs font-semibold text-[#5A2C86] border border-[#FFC107]/40 mb-3">
            <Crown size={14} className="text-[#FFC107]" /> Mode Pro
          </div>
          <h4 className="text-lg font-bold text-slate-900 mb-2">Outils professionnels</h4>
          <p className="text-slate-500 text-sm mb-5">
            Rédaction avancée, mise en page premium, exports multi-formats,
            statistiques détaillées et support prioritaire.
          </p>
          <button className="bg-[#5A2C86] hover:bg-[#4a2170] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors">
            Passer en Mode Pro <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}