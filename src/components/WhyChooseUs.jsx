import { ShieldCheck, Tag, Sparkles, RefreshCw } from 'lucide-react';

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Pure Quality Assurance',
    description:
      'Every Kanchipuram and Soft Silk saree is sourced from trusted weavers and checked for authentic zari and silk purity.',
  },
  {
    icon: Tag,
    title: 'Direct Loom Pricing',
    description:
      'Fair, transparent INR pricing with no middleman markups—giving you showroom luxury at honest family-friendly rates.',
  },
  {
    icon: Sparkles,
    title: 'Bridal Styling Help',
    description:
      'Dedicated in-store stylists to help brides and families match sarees, blouses, andMuhurtham drapes effortlessly.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Exchange Policy',
    description:
      'Shop with peace of mind with our straightforward 7-day showroom exchange on unused sarees with original bill & tags.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            The VIJAY TEX Promise
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-navy">
            Why Families Choose Us
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-off-white text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
