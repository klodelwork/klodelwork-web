"use client";

import { X, Copy, MessageCircle, Send, Globe, Hash, Mail, ArrowRight } from "lucide-react";
import { useState } from "react";

interface ShareDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareDrawer({ isOpen, onClose }: ShareDrawerProps) {
  const [copied, setCopied] = useState(false);
  const shopUrl = "https://klodelwork.com/fomadev"; // URL fictive pour l'instant

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(shopUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { name: "Partager sur Whatsapp", icon: MessageCircle, color: "text-green-500" },
    { name: "Partager sur Telegram", icon: Send, color: "text-blue-400" },
    { name: "Partager sur Facebook", icon: Globe, color: "text-blue-600" }, // Remplacé par Globe
    { name: "Partager sur X", icon: Hash, color: "text-black" }, // Remplacé par Hash
    { name: "Partager par email", icon: Mail, color: "text-gray-700" },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      
      {/* Fond sombre (Backdrop) */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Tiroir latéral (Drawer) */}
      <div className="relative w-full max-w-md h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* En-tête */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-slate-900">Partager votre boutique</h2>
          <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-slate-700 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenu */}
        <div className="p-6 flex-1 overflow-y-auto">
          
          {/* Champ URL + Bouton Copier */}
          <div className="flex items-center justify-between bg-[#f9fafb] border border-gray-200 rounded-lg p-3 mb-8">
            <span className="text-sm text-slate-600 truncate mr-3">
              {shopUrl}
            </span>
            <button 
              onClick={handleCopy}
              className="p-2 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors flex-shrink-0 relative group"
              title="Copier le lien"
            >
              <Copy size={16} className="text-gray-500" />
              {copied && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded">
                  Copié !
                </span>
              )}
            </button>
          </div>

          {/* Options de partage */}
          <div className="space-y-3">
            {shareOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button 
                  key={option.name}
                  className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <Icon size={20} className={option.color} />
                    <span className="text-sm font-medium text-slate-900">{option.name}</span>
                  </div>
                  <ArrowRight size={18} className="text-gray-400 group-hover:text-slate-700 transition-colors" />
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}