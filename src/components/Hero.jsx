import { Sparkles, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1800&q=80"
          alt="South Indian Silk Saree Showcase"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-1.5 text-xs sm:text-sm font-medium text-orange-200 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Virudhachalam&apos;s Premier Saree Showroom</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            Grace Woven in <span className="text-primary">Every Thread</span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl italic text-orange-100/90 font-serif">
            Your identity begins here...
          </p>

          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            Discover handpicked Kanchipuram Pure Silks, Muhurtham Bridal Sarees,
            Soft Silks, and everyday Handloom Cottons crafted for timeless South
            Indian elegance.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark transition-all"
            >
              <span>Explore Sarees</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition-all"
            >
              <MapPin className="h-4 w-4 text-primary" />
              <span>Visit Showroom</span>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/15">
            <div className="flex items-center gap-2.5 text-sm text-slate-200">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <span>100% Authentic Silk</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-200">
              <Sparkles className="h-5 w-5 text-primary shrink-0" />
              <span>Latest Bridal Collections</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-200">
              <MapPin className="h-5 w-5 text-primary shrink-0" />
              <span>Virudhachalam&apos;s Trusted Showroom</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
