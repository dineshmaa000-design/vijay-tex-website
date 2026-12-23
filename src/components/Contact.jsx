import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/sarees';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!/^[0-9+\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your enquiry message.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setFormData({ name: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Visit Our Showroom
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-navy">
            Contact &amp; Store Location
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            We welcome you to experience our saree collections in person at
            Palakkarai, Virudhachalam, or send us a quick message below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Details + Map */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-off-white text-primary flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-navy">Showroom Address</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    No. 17, Junction Road, Palakkarai,
                    <br />
                    Virudhachalam, Tamil Nadu, Pin - 606001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-off-white text-primary flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-navy">Phone &amp; WhatsApp</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm">
                    <a
                      href="tel:+919514555444"
                      className="text-slate-700 hover:text-primary font-medium"
                    >
                      +91 9514555444
                    </a>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-off-white text-primary flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-navy">Email</h3>
                  <a
                    href="mailto:vijayhiistyle@gmail.com"
                    className="text-sm text-slate-700 hover:text-primary mt-1 inline-block"
                  >
                    vijayhiistyle@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-off-white text-primary flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-navy">Store Hours</h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Open Daily: 9:30 AM – 9:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm h-64 bg-white">
              <iframe
                title="VIJAY TEX Palakkarai Virudhachalam Map"
                src="https://www.google.com/maps?q=Palakkarai,+Virudhachalam,+Tamil+Nadu+606001&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-navy">
              Send an Enquiry
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Looking for a specific saree color, bridal bulk order, or price?
              Write to us and our team will reach out.
            </p>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>
                  Thank you! Your enquiry has been received. We will contact you
                  shortly.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Priya Sundaram"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-navy focus:border-primary focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="e.g., +91 98765 43210"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-navy focus:border-primary focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us what saree collection or occasion you are shopping for..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-navy focus:border-primary focus:outline-none resize-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
              >
                <Send className="h-4 w-4" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
