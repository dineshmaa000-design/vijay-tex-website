import { Heart, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-lg bg-off-white">
              <img
                src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=80"
                alt="Traditional South Indian Silk Sarees at VIJAY TEX"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden sm:flex items-center gap-3 absolute -bottom-6 -right-6 bg-navy text-white p-5 rounded-2xl shadow-xl max-w-xs">
              <Award className="h-10 w-10 text-primary shrink-0" />
              <div>
                <p className="font-serif text-lg font-bold">Trusted Legacy</p>
                <p className="text-xs text-slate-300">
                  Serving families across Virudhachalam &amp; Cuddalore
                </p>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <Heart className="h-3.5 w-3.5" />
              Our Story
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-navy">
              Tradition Meets Modern Elegance at VIJAY TEX
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              Located in the heart of Palakkarai, Virudhachalam,{' '}
              <strong className="text-navy">VIJAY TEX</strong> was founded with a
              simple promise: to bring authentic South Indian weaves, pure silk
              craftsmanship, and honest pricing under one welcoming roof.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Every saree in our showroom—from grand Muhurtham Kanchipuram
              pattus to lightweight Soft Silks and everyday Chettinad Cottons—is
              personally handpicked from master weavers. Whether you are
              shopping for a wedding trousseau, a festive celebration, or
              daily grace, our family is honored to be part of your story.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">
                  500+
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Curated Designs
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">
                  100%
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Pure Silk Assurance
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-primary">
                  7 Days
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Easy Exchange
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
