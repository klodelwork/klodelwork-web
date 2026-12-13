import { 
  ArrowRight, 
  ArrowUpRight,
  Settings, 
  User, 
  Palette, 
  Globe, 
  BookOpen,
  Search,
  Code2,
  Bell,
  Headset,
  Users,
  Receipt,
  ArrowLeftRight,
  Trash2,
  Key
} from "lucide-react";

export default function SettingsPage() {
  
  // Composant réutilisable pour les cartes
  const SettingCard = ({ tool }: { tool: any }) => {
    const Icon = tool.icon;
    const ArrowIcon = tool.isExternal ? ArrowUpRight : ArrowRight;
    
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
          <ArrowIcon size={18} />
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
      
      {/* =========================================
          SECTION : BOUTIQUE
      ========================================= */}
      <div>
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">
            Boutique
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingCard tool={{ title: "Identité de la boutique", description: "Définissez le nom, le logo, la description et les réseaux sociaux de votre boutique.", icon: Settings, bgColor: "bg-pink-100", textColor: "text-pink-600" }} />
          <SettingCard tool={{ title: "Profil du Créateur", description: "Personnalisez votre profil créateur pour mettre en valeur votre expertise et vous connecter avec les...", icon: User, bgColor: "bg-green-100", textColor: "text-green-600", isNew: true }} />
          <SettingCard tool={{ title: "Apparence & Thème", description: "Modifiez le thème, les couleurs, la typographie et la mise en page de votre boutique.", icon: Palette, bgColor: "bg-yellow-100", textColor: "text-yellow-600", isNew: true }} />
          <SettingCard tool={{ title: "Nom de domaine", description: "Connectez et personnalisez le nom de domaine de votre boutique.", icon: Globe, bgColor: "bg-teal-100", textColor: "text-teal-600" }} />
          <SettingCard tool={{ title: "Pages", description: "Créez et gérez vos pages de contenu (mentions légales, politique de confidentialité, etc.).", icon: BookOpen, bgColor: "bg-purple-100", textColor: "text-purple-600" }} />
        </div>
      </div>

      {/* =========================================
          SECTION : MARKETING
      ========================================= */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">
            Marketing
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingCard tool={{ title: "SEO & Référencement", description: "Optimisez les titres, descriptions et métadonnées pour les moteurs de recherche.", icon: Search, bgColor: "bg-blue-100", textColor: "text-blue-600" }} />
          <SettingCard tool={{ title: "Pixels et Tracking", description: "Connectez Facebook Pixel, Google Tag Manager, TikTok Pixel et ajoutez vos propres scripts de suivi.", icon: Code2, bgColor: "bg-green-100", textColor: "text-green-600" }} />
        </div>
      </div>

      {/* =========================================
          SECTION : COMMUNICATION
      ========================================= */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">
            Communication
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingCard tool={{ title: "Notifications", description: "Gérez les alertes email et Telegram pour suivre l'activité de votre boutique.", icon: Bell, bgColor: "bg-green-100", textColor: "text-green-600" }} />
          <SettingCard tool={{ title: "Support client", description: "Configurez vos informations de contact et les options de support pour vos clients.", icon: Headset, bgColor: "bg-yellow-100", textColor: "text-yellow-600" }} />
        </div>
      </div>

      {/* =========================================
          SECTION : COMPTES
      ========================================= */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">
            Comptes
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Ici, Mon Profil a une flèche externe (ArrowUpRight) */}
          <SettingCard tool={{ title: "Mon Profil", description: "Gérez vos informations personnelles, mot de passe et préférences de connexion.", icon: User, bgColor: "bg-yellow-100", textColor: "text-yellow-600", isExternal: true }} />
          <SettingCard tool={{ title: "Équipe & Collaborateurs", description: "Gérez vos collaborateurs, ajoutez de nouveaux membres et suivez leur activité sur votre boutique.", icon: Users, bgColor: "bg-blue-100", textColor: "text-blue-600" }} />
          <SettingCard tool={{ title: "Facturation", description: "Suivez votre progression et augmentez vos revenus", icon: Receipt, bgColor: "bg-green-100", textColor: "text-green-600" }} />
          <SettingCard tool={{ title: "Transferts de propriété", description: "Gérez les demandes de transfert de propriété de la boutique et suivez leur statut.", icon: ArrowLeftRight, bgColor: "bg-pink-100", textColor: "text-pink-600", isNew: true }} />
          <SettingCard tool={{ title: "Suppression du compte", description: "Gérez votre compte personnel, y compris sa suppression.", icon: Trash2, bgColor: "bg-red-100", textColor: "text-red-600" }} />
        </div>
      </div>

      {/* =========================================
          SECTION : DÉVELOPPEUR
      ========================================= */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">
            Développeur
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SettingCard tool={{ title: "Clés API", description: "Créez et gérez des clés API pour intégrer votre boutique avec des applications et services externes.", icon: Key, bgColor: "bg-pink-100", textColor: "text-pink-600", isNew: true }} />
        </div>
      </div>

    </div>
  );
}