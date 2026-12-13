import { 
  ArrowRight, 
  ArrowUpRight,
  Link2, 
  Workflow, 
  ClipboardList, 
  Activity, 
  Bot,
  Puzzle,
  Zap,
  Code
} from "lucide-react";

export default function AutomationsPage() {
  
  // Section 1 : Automatisations internes
  const internalTools = [
    {
      title: "Intégrations",
      description: "Connectez vos outils marketing et applications externes (Brevo, Kit (ex ConvertKit), Systeme.io, etc.).",
      icon: Link2,
      bgColor: "bg-pink-100",
      textColor: "text-pink-600",
      isNew: false,
    },
    {
      title: "Workflows",
      description: "Automatisez diverses actions (email, ajout de tag...) suite à un événement (vente...).",
      icon: Workflow,
      bgColor: "bg-yellow-100",
      textColor: "text-yellow-600",
      isNew: false,
    },
    {
      title: "Tâches",
      description: "Appliquez une action unique à un groupe de ventes que vous sélectionnez.",
      icon: ClipboardList,
      bgColor: "bg-cyan-100",
      textColor: "text-cyan-600",
      isNew: false,
    },
    {
      title: "Pulses",
      description: "Envoyez les événements (ventes, etc.) en temps réel vers vos apps (Zapier, Make).",
      icon: Activity,
      bgColor: "bg-purple-100",
      textColor: "text-purple-600",
      isNew: false,
    },
    {
      title: "Connexion MCP",
      description: "Connectez des assistants IA à vos données KlodelWork et interrogez-les en langage naturel.",
      icon: Bot,
      bgColor: "bg-blue-100",
      textColor: "text-blue-600",
      isNew: true,
    }
  ];

  // Section 2 : Services externes
  const externalTools = [
    {
      title: "n8n",
      description: "Connectez KlodelWork à des milliers d'applications via n8n. Construisez des workflows flexibles et auto...",
      icon: Workflow, // Icône générique pour n8n
      bgColor: "bg-[#ff6b6b]", // Rouge n8n
      textColor: "text-white",
      isNew: true,
    },
    {
      title: "Make",
      description: "Connectez KlodelWork à des milliers d'applications via Make.",
      icon: Puzzle, // Icône générique pour Make
      bgColor: "bg-[#7b1fa2]", // Violet Make
      textColor: "text-white",
      isNew: true,
    },
    {
      title: "Zapier",
      description: "Connectez KlodelWork à des milliers d'applications via Zapier.",
      icon: Zap, // Icône générique pour Zapier
      bgColor: "bg-[#ff4f00]", // Orange Zapier
      textColor: "text-white",
      isNew: true,
    },
    {
      title: "API",
      description: "Accédez à l'API KlodelWork pour créer des intégrations personnalisées et automatiser vos workflows.",
      icon: Code,
      bgColor: "bg-rose-100",
      textColor: "text-rose-600",
      isNew: true,
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10 pb-10">
      
      {/* =========================================
          SECTION 1 : AUTOMATISATIONS
      ========================================= */}
      <div>
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-2">
            Automatisations
          </h1>
          <p className="text-slate-500 text-sm md:text-base">
            Gagnez du temps en connectez vos outils et automatisez les tâches répétitives
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {internalTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div 
                key={tool.title}
                className="group bg-[#f9fafb] hover:bg-gray-100 border border-gray-100 rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition-all relative"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tool.bgColor} ${tool.textColor}`}>
                  <Icon size={22} />
                </div>

                <div className="flex-1 pr-6">
                  <h3 className="font-bold text-slate-900 text-sm mb-1">{tool.title}</h3>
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
          })}
        </div>
      </div>

      {/* =========================================
          SECTION 2 : SERVICES EXTERNES
      ========================================= */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-2">
            Services externes
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            Connectez-vous aux plateformes d'automatisation tierces
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {externalTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div 
                key={tool.title}
                className="group bg-[#f9fafb] hover:bg-gray-100 border border-gray-100 rounded-2xl p-5 flex items-center gap-4 cursor-pointer transition-all relative"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${tool.bgColor} ${tool.textColor}`}>
                  <Icon size={22} />
                </div>

                <div className="flex-1 pr-6">
                  <h3 className="font-bold text-slate-900 text-sm mb-1">{tool.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{tool.description}</p>
                </div>

                {/* Flèche externe (diagonale) pour les services tiers */}
                <div className="absolute right-5 text-slate-400 group-hover:text-slate-700 transition-colors">
                  <ArrowUpRight size={18} />
                </div>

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

    </div>
  );
}