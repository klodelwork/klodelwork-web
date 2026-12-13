"use client";

import { X, MessageSquare, PlayCircle, Headphones } from "lucide-react";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Fond sombre (Backdrop) */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Contenu de la modale */}
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Bouton fermer (optionnel, mais bonne pratique) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-slate-700 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X size={18} />
        </button>

        {/* En-tête avec les avatars */}
        <div className="flex flex-col items-center text-center mt-2 mb-8">
          {/* On simule les 3 avatars avec des cercles superposés */}
          <div className="flex -space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-white flex items-center justify-center text-white text-xs font-bold">👨🏾</div>
            <div className="w-10 h-10 rounded-full bg-slate-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">👩🏽</div>
            <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-white text-xs font-bold">👨🏻</div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            Nous sommes là pour vous aider !
          </h2>
          <p className="text-sm text-slate-500 max-w-sm">
            Obtenez des réponses instantanées aux questions courantes dans notre centre d'aide ou discutez avec notre équipe.
          </p>
        </div>

        {/* Bouton principal */}
        <button className="w-full bg-[#1a1a1a] hover:bg-black text-white py-3 rounded-xl text-sm font-semibold transition-colors mb-6 shadow-sm">
          Visiter le centre d'aide
        </button>

        {/* Liste des liens d'aide */}
        <div className="space-y-3">
          {/* Lien 1 */}
          <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors group">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
              <MessageSquare size={18} className="text-gray-500" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-blue-600 mb-0.5">Explorer le Hub des Créateurs</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Trouvez et engagez un expert KlodelWork qualifié pour faire progresser votre entreprise.</p>
            </div>
          </div>

          {/* Lien 2 */}
          <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors group">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
              <PlayCircle size={18} className="text-gray-500" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-blue-600 mb-0.5">Regarder les tutoriels</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Nous proposons des sessions éducatives quotidiennes qui peuvent vous aider à maîtriser KlodelWork.</p>
            </div>
          </div>

          {/* Lien 3 */}
          <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors group">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
              <Headphones size={18} className="text-gray-500" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-blue-600 mb-0.5">Démarrer le chat en direct</h3>
              <p className="text-xs text-slate-500 leading-relaxed">Nous sommes là pour vous quand vous en avez besoin.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}