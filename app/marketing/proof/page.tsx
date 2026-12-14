import { ShieldCheck, Plus, Info } from "lucide-react";

export default function ProofPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh] text-center px-4">
      
      {/* Icône centrale (Cercle cyan clair) */}
      <div className="w-20 h-20 bg-cyan-100 rounded-full flex items-center justify-center mb-6">
        <ShieldCheck size={36} className="text-slate-700" />
      </div>

      {/* Titre et description */}
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
        Créez votre premier widget Proof
      </h2>
      <p className="text-slate-500 text-sm md:text-base max-w-lg mx-auto mb-8">
        Les widgets Proof affichent vos avis clients directement sur votre site web. Renforcez la confiance de vos visiteurs et augmentez vos ventes.
      </p>

      {/* Boutons d'action */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button className="flex items-center justify-center gap-2 bg-[#FFC107] hover:bg-[#e0a800] text-black px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Plus size={18} /> Créer un widget
        </button>
        <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 px-6 py-3 rounded-lg text-sm font-semibold transition-colors shadow-sm">
          <Info size={18} className="text-gray-400" /> En savoir plus
        </button>
      </div>

    </div>
  );
}