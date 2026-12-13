import { 
  ArrowRight, 
  MessageSquare, 
  Calendar, 
  Key, 
  FileText, 
  FileSpreadsheet, 
  Trophy, 
  Camera,
  FolderOpen,
  Trash2
} from "lucide-react";

export default function MorePage() {
  
  // Section 1 : Avis (Carte seule)
  const singleTool = [
    {
      title: "Avis",
      description: "Gérer et surveiller les avis et notes des clients",
      icon: MessageSquare,
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-600",
      isNew: false,
    }
  ];

  // Section 2 : Produits & livraison
  const productsTools = [
    {
      title: "Séances de coaching",
      description: "Consultez et gérez vos réservations de séances de coaching.",
      icon: Calendar,
      bgColor: "bg-cyan-100",
      textColor: "text-cyan-600",
      isNew: true,
    },
    {
      title: "Licences",
      description: "Gérez les licences émises et consultez l'historique des activations",
      icon: Key,
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      isNew: true,
    }
  ];

  // Section 3 : Finances & rapports
  const financeTools = [
    {
      title: "Relevés",
      description: "Générez des relevés PDF pour vos règlements et revenus",
      icon: FileText,
      bgColor: "bg-green-100",
      textColor: "text-green-600",
      isNew: true,
    },
    {
      title: "Exports",
      description: "Téléchargez vos données dans différents formats pour analyse",
      icon: FileSpreadsheet,
      bgColor: "bg-emerald-100",
      textColor: "text-emerald-600",
      isNew: true,
    }
  ];

  // Section 4 : Réalisations & preuve sociale
  const socialTools = [
    {
      title: "Trophée",
      description: "Débloquez des succès et célébrez les étapes importantes de votre boutique",
      icon: Trophy,
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      isNew: true,
    },
    {
      title: "Spotlights",
      description: "Transformez vos réalisations en preuves sociales partageables",
      icon: Camera,
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-600",
      isNew: true,
    }
  ];

  // Section 5 : Gestion des ressources
  const resourcesTools = [
    {
      title: "Médias",
      description: "Gérez et organisez tous vos fichiers numériques et médias",
      icon: FolderOpen,
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
      isNew: false,
    },
    {
      title: "Corbeille",
      description: "Voir et restaurer les ressources supprimées",
      icon: Trash2,
      bgColor: "bg-red-100",
      textColor: "text-red-600",
      isNew: true,
    }
  ];

  // Composant réutilisable pour les cartes
  const ToolCard = ({ tool }: { tool: any }) => {
    const Icon = tool.icon;
    return (
      <div className="group bg-[#f9fafb] hover:bg-gray-100 border border-gray-100 rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition-all relative">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tool.bgColor} ${tool.textColor}`}>
          <Icon size={22} />
        </div>

        <div className="flex-1 pr-8">
          <h4 className="font-bold text-slate-900 text-sm mb-1">{tool.title}</h4>
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{tool.description}</p>
        </div>

        <div className="absolute right-5 text-slate-400 group-hover:text-slate-700 transition-colors">
          <ArrowRight size={18} />
        </div>

        {tool.isNew && (
          <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            Nouveau
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10 pb-10">
      
      {/* En-tête de la page */}
      <div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2">
          Plus
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          Accédez à des fonctionnalités et outils supplémentaires pour votre boutique
        </p>
      </div>

      {/* SECTION : Avis (Seul sur sa ligne) */}
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {singleTool.map((tool) => <ToolCard key={tool.title} tool={tool} />)}
        </div>
      </div>

      {/* SECTION : Produits & livraison */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-1">
            Produits & livraison
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Gérez vos licences et réservations de sessions
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {productsTools.map((tool) => <ToolCard key={tool.title} tool={tool} />)}
        </div>
      </div>

      {/* SECTION : Finances & rapports */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-1">
            Finances & rapports
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Générez des relevés et exportez vos données
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {financeTools.map((tool) => <ToolCard key={tool.title} tool={tool} />)}
        </div>
      </div>

      {/* SECTION : Réalisations & preuve sociale */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-1">
            Réalisations & preuve sociale
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Célébrez vos étapes clés et partagez votre succès
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialTools.map((tool) => <ToolCard key={tool.title} tool={tool} />)}
        </div>
      </div>

      {/* SECTION : Gestion des ressources */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-1">
            Gestion des ressources
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Organisez vos fichiers et gérez le contenu supprimé
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resourcesTools.map((tool) => <ToolCard key={tool.title} tool={tool} />)}
        </div>
      </div>

    </div>
  );
}