import { Search, Sun, Plus, LayoutGrid, User } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-96">
          <Search size={16} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Trouvez n'importe quoi ! Appuyez sur ⌘ + K" 
            className="bg-transparent border-none outline-none text-sm ml-2 w-full text-slate-700 placeholder-gray-400" 
          />
        </div>
      </div>
      
      <div className="flex items-center gap-3 md:gap-4 text-gray-500">
        <button className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
          Visiter ma boutique
        </button>
        <button className="hover:text-slate-900"><Sun size={18} /></button>
        <button className="hidden md:block hover:text-slate-900"><Plus size={18} /></button>
        <button className="hidden md:block hover:text-slate-900"><LayoutGrid size={18} /></button>
        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
          <User size={16} />
        </div>
      </div>
    </header>
  );
}