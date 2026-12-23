import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Priya Sundaram',
    location: 'Virudhachalam',
    text: 'Bought my wedding Muhurtham Kanchipuram saree from VIJAY TEX. The zari work and color were breathtaking, and the staff helped our entire family pick matching drapes.',
  },
  {
    name: 'Kavitha Rajendran',
    location: 'Neyveli',
    text: 'My go-to showroom for Soft Silk and Chettinad Cotton sarees. Very reasonable prices compared to big cities, and the fabric quality is always genuine.',
  },
  {
    name: 'Meenakshi Balasubramanian',
    location: 'Cuddalore',
    text: 'Warm hospitality and a wonderful collection! I enquired on WhatsApp first and visited the Palakkarai showroom—the saree looked even better in person.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Customer Love
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-navy">
            Words from Our Happy Patrons
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="relative bg-off-white rounded-2xl p-7 border border-orange-100/70 flex flex-col justify-between"
            >
              <div>
                <Quote className="h-8 w-8 text-primary/30 mb-3" />
                <div className="flex items-center gap-1 text-primary mb-3">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-orange-200/50">
                <p className="font-serif font-bold text-navy">{review.name}</p>
                <p className="text-xs text-slate-500">{review.location}, Tamil Nadu</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
