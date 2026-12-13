"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  FileText, PlayCircle, Key, Layers, Video, Briefcase, Users, 
  CheckCircle2, Zap, ShieldCheck, FileArchive 
} from "lucide-react";

export default function CreateProductPage() {
  const router = useRouter();
  // État pour gérer la sélection (par défaut "Fichiers")
  const [selectedType, setSelectedType] = useState("Fichiers");

  // Liste des types de produits
  const productTypes = [
    { id: "Fichiers", label: "Fichiers", icon: FileText, color: "text-yellow-600", bg: "bg-yellow-100", border: "border-yellow-400", isNew: false },
    { id: "Formations", label: "Formations", icon: PlayCircle, color: "text-blue-600", bg: "bg-blue-100", border: "border-blue-400", isNew: false },
    { id: "Licences", label: "Licences", icon: Key, color: "text-purple-600", bg: "bg-purple-100", border: "border-purple-400", isNew: true },
    { id: "Bundles", label: "Bundles", icon: Layers, color: "text-green-600", bg: "bg-green-100", border: "border-green-400", isNew: true },
    { id: "Coaching", label: "Coaching", icon: Video, color: "text-teal-600", bg: "bg-teal-100", border: "border-teal-400", isNew: true },
    { id: "Services", label: "Services", icon: Briefcase, color: "text-slate-700", bg: "bg-slate-200", border: "border-slate-400", isNew: false },
    { id: "Communauté", label: "Communauté", icon: Users, color: "text-red-600", bg: "bg-red-100", border: "border-red-400", isNew: true },
  ];

  // Détails à afficher selon la sélection
  const detailsMap: Record<string, { description: string; features: string[] }> = {
    "Fichiers": {
      description: "E-books, templates, fichiers audio : vos clients téléchargent instantanément après achat.",
      features: ["Livraison automatique", "Tous formats acceptés (PDF, ZIP, MP3, etc.)", "Protection anti-piratage intégrée"]
    },
    "Formations": {
      description: "Créez des parcours d'apprentissage en ligne structurés avec des vidéos et des documents.",
      features: ["Espace membre dédié", "Suivi de progression", "Accès sécurisé"]
    },
    "Licences": {
      description: "Vendez des clés d'activation pour vos logiciels ou abonnements.",
      features: ["Génération automatique de clés", "Gestion des stocks", "Suivi des activations"]
    }
  };

  const currentDetails = detailsMap[selectedType] || detailsMap["Fichiers"];

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 flex flex-col min-h-[80vh]">
      
      {/* Titre */}
      <h1 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 text-center mb-10">
        Quel type de produit désirez-vous créer ?
      </h1>

      {/* Grille de sélection */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {productTypes.map((type) => {
          const isSelected = selectedType === type.id;
          const Icon = type.icon;

          return (
            <div 
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`relative cursor-pointer rounded-2xl p-4 flex flex-col justify-between h-28 border-2 transition-all ${
                isSelected 
                  ? `${type.border} bg-white shadow-sm` 
                  : "border-gray-100 bg-white hover:border-gray-200 shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${type.bg} ${type.color}`}>
                  <Icon size={20} />
                </div>
                
                {/* Cercle de sélection ou Badge Nouveau */}
                {isSelected ? (
                   <CheckCircle2 size={20} className="text-yellow-500" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-gray-200"></div>
                )}
              </div>

              <span className={`text-sm font-medium mt-4 ${isSelected ? "text-slate-900" : "text-slate-600"}`}>
                {type.label}
              </span>

              {/* Badge Nouveau */}
              {type.isNew && (
                <div className="absolute -top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Nouveau
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Boîte de détails */}
      <div className="bg-[#f9fafb] rounded-2xl p-6 md:p-8 border border-gray-100 mb-8 flex-1">
        <h2 className="text-xl font-bold text-slate-900 mb-2">{selectedType}</h2>
        <p className="text-sm text-slate-500 mb-6">{currentDetails.description}</p>
        
        <div className="space-y-3">
          {currentDetails.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 text-sm text-slate-700 bg-white p-3 rounded-lg border border-gray-100">
              {index === 0 ? <Zap size={16} className="text-yellow-500" /> : 
               index === 1 ? <FileArchive size={16} className="text-blue-500" /> : 
               <ShieldCheck size={16} className="text-green-500" />}
              {feature}
            </div>
          ))}
        </div>
      </div>

      {/* Bouton Continuer */}
      <div className="text-center">
        <button 
          onClick={() => router.push('/products/create/form')}
          className="w-full bg-[#FFC107] hover:bg-[#e0a800] text-black py-3.5 rounded-xl text-sm font-bold transition-colors shadow-sm mb-4"
        >
          Continuer
        </button>
        <p className="text-xs text-slate-500">
          Besoin d'aide pour choisir ? <span className="text-blue-600 cursor-pointer hover:underline">Consultez notre guide</span>
        </p>
      </div>

    </div>
  );
}