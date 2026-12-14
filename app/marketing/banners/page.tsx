import { AppWindow, Plus, Info } from "lucide-react";

export default function BannersPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] text-center px-4">
      
      {/* Icône centrale */}
      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6">
        <AppWindow size={36} className="text-slate-700" />
      </div>

      {/* Titre et description */}
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Créez votre première bannière
      </h2>
      <p className="text-slate-500 text-sm md:text-base max-w-lg mx-auto mb-8">
        Les bannières vous aident à promouvoir des offres, des annonces et des messages importants auprès de vos clients. Commencez par créer votre première bannière !
      </p>

      {/* Boutons d'action */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button className="flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} /> Créer une bannière
        </button>
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Info size={18} className="text-gray-400" /> En savoir plus
        </button>
      </div>

    </div>
  );
}