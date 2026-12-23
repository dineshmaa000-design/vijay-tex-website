import { X } from 'lucide-react';

const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective Date: January 1, 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit an enquiry through our website contact form, we collect your name, phone number, and message solely to respond to your saree or showroom enquiry.',
      },
      {
        heading: '2. Cookies & Analytics',
        body: 'Our website uses minimal essential browser storage for smooth navigation and does not sell or rent your personal browsing data to third parties.',
      },
      {
        heading: '3. Third-Party Links',
        body: 'Our site contains links to WhatsApp (for quick product enquiries) and an embedded Google Map (for showroom directions). Interacting with those services is governed by their respective privacy policies.',
      },
      {
        heading: '4. Data Security & Contact',
        body: 'We take reasonable measures to protect your submitted contact details. For any privacy-related questions or data deletion requests, please email us at vijayhiistyle@gmail.com.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective Date: January 1, 2026',
    sections: [
      {
        heading: '1. Pricing & Availability',
        body: 'All prices displayed on the VIJAY TEX website are in Indian Rupees (INR) and are indicative of our showroom range. Final availability and pricing are confirmed at our Virudhachalam showroom or via official WhatsApp enquiry.',
      },
      {
        heading: '2. Colour & Texture Variations',
        body: 'We strive to display saree colours accurately; however, slight variations in shade or zari sheen may occur due to screen settings, lighting, and the handwoven nature of pure silk and cotton.',
      },
      {
        heading: '3. Showroom vs. Online Enquiries',
        body: 'This website serves as a digital catalogue and enquiry portal. Orders and purchases are completed in-store at our Palakkarai showroom or through confirmed WhatsApp communication.',
      },
      {
        heading: '4. Intellectual Property & Jurisdiction',
        body: 'All brand names, logos, and content belong to VIJAY TEX. Any disputes arising from the use of this website shall be subject to the jurisdiction of courts in Virudhachalam, Tamil Nadu.',
      },
    ],
  },
  return: {
    title: 'Return & Exchange Policy',
    updated: 'Effective Date: January 1, 2026',
    sections: [
      {
        heading: '1. 7-Day Showroom Exchange',
        body: 'We offer a hassle-free 7-day exchange from the date of purchase at our Virudhachalam showroom.',
      },
      {
        heading: '2. Eligibility Conditions',
        body: 'Sarees must be unused, unwashed, unfolded in their original condition, and accompanied by the original purchase bill and intact price/silk tags.',
      },
      {
        heading: '3. Exclusions',
        body: 'Exchanges are not applicable on sarees with stitched blouses, fall/pico alterations, custom-ordered bridal pieces, or items damaged after purchase.',
      },
      {
        heading: '4. Need Assistance?',
        body: 'For exchange support, visit No. 17, Junction Road, Palakkarai, Virudhachalam, or call +91 9514555444.',
      },
    ],
  },
};

export default function LegalModal({ activePolicy, onClose }) {
  if (!activePolicy || !LEGAL_CONTENT[activePolicy]) return null;

  const content = LEGAL_CONTENT[activePolicy];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-off-white hover:text-navy transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <h2
          id="legal-modal-title"
          className="font-serif text-2xl sm:text-3xl font-bold text-navy pr-8"
        >
          {content.title}
        </h2>
        <p className="mt-1 text-xs text-slate-400">{content.updated}</p>

        <div className="mt-6 space-y-5">
          {content.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="font-serif text-base font-bold text-navy">
                {sec.heading}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
