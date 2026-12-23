import { useState, useMemo } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import {
  SAREES,
  SAREE_CATEGORIES,
  formatINR,
  getWhatsAppEnquiryUrl,
} from '../data/sarees';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80';

export default function Collections({ searchQuery = '' }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSarees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SAREES.filter((saree) => {
      const matchesCategory =
        activeCategory === 'All' || saree.category === activeCategory;
      const matchesSearch =
        !query ||
        saree.name.toLowerCase().includes(query) ||
        saree.fabric.toLowerCase().includes(query) ||
        saree.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="collections" className="py-16 sm:py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Curated Saree Gallery
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-navy">
            Featured Saree Collections
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Explore our signature weaves—from heirloom Kanchipuram silks to
            breathable daily cottons.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {SAREE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/25'
                    : 'bg-white text-navy border border-slate-200 hover:border-primary hover:text-primary'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredSarees.length === 0 ? (
          <div className="mt-12 text-center py-12 bg-white rounded-2xl border border-slate-100">
            <p className="text-slate-600">
              No sarees matched your search. Try another keyword or category.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredSarees.map((saree) => (
              <article
                key={saree.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={saree.image}
                    alt={saree.name}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== FALLBACK_IMAGE) {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }
                    }}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {saree.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-sm">
                      {saree.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 rounded-full bg-navy/85 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
                    {saree.category}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-navy group-hover:text-primary transition-colors">
                      {saree.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{saree.fabric}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                        Starting at
                      </span>
                      <span className="text-lg font-bold text-navy">
                        {formatINR(saree.price)}
                      </span>
                    </div>

                    <a
                      href={getWhatsAppEnquiryUrl(saree.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-primary-dark transition-colors shadow-sm"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
