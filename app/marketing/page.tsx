import Link from "next/link";
import { 
  ArrowRight, 
  BadgePercent, 
  Layers, 
  LayoutTemplate, 
  Puzzle, 
  ShieldCheck, 
  Megaphone, 
  Crosshair 
} from "lucide-react";

export default function MarketingPage() {
  
  // Liste des outils marketing
  const marketingTools = [
    {
      title: "Réductions",
      description: "Offrez des réductions et codes promo pour déclencher l'achat et stimuler vos ventes.",
      icon: BadgePercent,
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-600",
      isNew: false,
      href: "/marketing/discounts",
    },
    {
      title: "Popups",
      description: "Mettez en avant vos offres et promotions à un moment clé pour inciter à l'action.",
      icon: Layers,
      bgColor: "bg-cyan-100",
      textColor: "text-cyan-600",
      isNew: false,
    },
    {
      title: "Makeups",
      description: "Créez des pages de vente qui convertissent vos visiteurs en clients.",
      icon: LayoutTemplate,
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      isNew: true,
    },
    {
      title: "Snap",
      description: "Snap permet d'intégrer le widget Chariow sur votre site web",
      icon: Puzzle,
      bgColor: "bg-indigo-100",
      textColor: "text-indigo-600",
      isNew: true,
    },
    {
      title: "Proof",
      description: "Intégrez les avis clients sur votre site pour renforcer la confiance et augmenter les conversions.",
      icon: ShieldCheck,
      bgColor: "bg-teal-100",
      textColor: "text-teal-600",
      isNew: true,
    },
    {
      title: "Bannières",
      description: "Diffusez un message promotionnel en haut de votre boutique pour augmenter la conversion.",
      icon: Megaphone,
      bgColor: "bg-green-100",
      textColor: "text-green-600",
      isNew: false,
    },
    {
      title: "Campagnes",
      description: "Créez des liens de suivi pour savoir quelles publicités ou réseaux amènent des clients.",
      icon: Crosshair,
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
      isNew: false,
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto">
      
      {/* En-tête de la page */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2">
          Marketing
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Boostez vos ventes avec des outils marketing puissants et faciles à utiliser
        </p>
      </div>

      {/* Grille des outils */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {marketingTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <div 
              key={tool.title}
              className="group bg-[#f9fafb] hover:bg-gray-100 border border-gray-100 rounded-2xl p-5 flex items-start gap-4 cursor-pointer transition-all relative"
            >
              
              {/* Icône de gauche */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tool.bgColor} ${tool.textColor}`}>
                <Icon size={20} />
              </div>

              {/* Texte central */}
              <div className="flex-1 pr-6">
                <h3 className="font-bold text-slate-900 text-sm mb-1 flex items-center gap-2">
                  {tool.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              {/* Flèche à droite */}
              <div className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-slate-700 transition-colors">
                <ArrowRight size={18} />
              </div>

              {/* Badge "Nouveau" */}
              {tool.isNew && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Nouveau
                </div>
              )}
              
            </div>
          );
        })}
      </div>

    </div>
  );
}