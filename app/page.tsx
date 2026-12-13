import Link from "next/link";
import { mockProducts } from "../data/mock";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navbar simple */}
      <header className="border-b border-slate-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-[#5A2C86]">
            Klodel<span className="text-[#D4AF37]">Work</span>
          </div>
          <nav className="flex gap-4">
            <Link href="/dashboard" className="text-sm font-medium hover:underline text-slate-600">
              Dashboard Créateur
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center container mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
          Vendez vos produits numériques <br />
          <span className="text-[#5A2C86]">sans aucune limite.</span>
        </h1>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto">
          KlodelWork est la plateforme tout-en-un pour créer votre boutique, automatiser vos livraisons et encaisser via Mobile Money ou Carte Bancaire.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-[#5A2C86] text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:bg-[#4a2170] transition-colors">
            Créer ma boutique <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Catalogue Produits */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-slate-900">Produits en vedette</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-40 bg-slate-200 relative overflow-hidden">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 mb-2 truncate">{product.title}</h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#5A2C86]">{product.price} FCFA</span>
                    <button className="p-2 bg-[#D4AF37] text-black rounded-lg hover:bg-[#b8952e] transition-colors">
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}