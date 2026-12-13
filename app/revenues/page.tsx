import { CircleDollarSign } from "lucide-react";

export default function RevenuesPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] text-center px-4">
      
      {/* Icône centrale (Cercle gris avec icône de monnaie) */}
      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6">
        <CircleDollarSign size={36} className="text-slate-700" />
      </div>

      {/* Titre et description */}
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Suivez vos revenus
      </h2>
      <p className="text-slate-500 text-sm md:text-base max-w-md mx-auto mb-8">
        Suivez vos revenus et vos transactions. Cette section affiche toutes vos règlements et leur statut.
      </p>

      {/* Bouton d'action */}
      <div className="flex justify-center">
        <button className="bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          En savoir plus
        </button>
      </div>

    </div>
  );
}