import { 
  ArrowRight, 
  Package, 
  Users, 
  HeartHandshake, 
  BarChart3,
  ChevronRight
} from "lucide-react";

export default function AffiliationPage() {
  
  // Liste des outils d'affiliation
  const affiliationTools = [
    {
      title: "Produits",
      description: "Gérez les produits de votre réseau d'affiliation",
      icon: Package,
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
    },
    {
      title: "Affilié",
      description: "Suivez les performances de vos affiliés et vos revenus générés",
      icon: Users,
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
    },
    {
      title: "Partenariats",
      description: "Gérez vos partenariats d'affiliation personnalisés",
      icon: HeartHandshake,
      bgColor: "bg-green-100",
      textColor: "text-green-600",
    },
    {
      title: "Analytiques",
      description: "Consultez des analyses détaillées et des informations sur votre réseau d'affiliation",
      icon: BarChart3,
      bgColor: "bg-cyan-100",
      textColor: "text-cyan-600",
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* En-tête de la page */}
      <div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2">
          Affiliation
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Gérez votre réseau d'affiliation et vos produits
        </p>
      </div>

      {/* Grande Bannière Verte */}
      <div className="bg-[#e8f5e9] rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-green-100">
        <div className="relative z-10 max-w-2xl">
          {/* Badge Nouveau */}
          <span className="inline-block bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full mb-4">
            Nouveau
          </span>
          
          {/* Titre */}
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
            KlodelWork Affiliate Network
          </h2>
          
          {/* Description */}
          <p className="text-slate-600 text-sm md:text-base">
            Multipliez vos ventes grâce à un réseau d'affiliés motivés. Ils font la promotion, vous récoltez les bénéfices.
          </p>
        </div>

        {/* Bouton noir */}
        <button className="relative z-10 shrink-0 flex items-center gap-2 bg-[#1a1a1a] hover:bg-black text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          En savoir plus <ChevronRight size={16} />
        </button>
      </div>

      {/* Grille des 4 cartes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {affiliationTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <div 
              key={tool.title}
              className="group bg-[#f9fafb] hover:bg-gray-100 border border-gray-100 rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition-all relative"
            >
              
              {/* Icône à gauche */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tool.bgColor} ${tool.textColor}`}>
                <Icon size={22} />
              </div>

              {/* Texte central */}
              <div className="flex-1 pr-8">
                <h3 className="font-bold text-slate-900 text-sm mb-1">
                  {tool.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              {/* Flèche à droite */}
              <div className="absolute right-5 text-slate-400 group-hover:text-slate-700 transition-colors">
                <ArrowRight size={18} />
              </div>
              
            </div>
          );
        })}
      </div>

    </div>
  );
}