export const WHATSAPP_NUMBER = '919514555444';

export const SAREE_CATEGORIES = [
  'All',
  'Kanchipuram Silk',
  'Bridal',
  'Soft Silk',
  'Cotton',
  'Fancy',
];

export const SAREES = [
  {
    id: 1,
    name: 'Royal Korvai Kanchipuram Silk',
    category: 'Kanchipuram Silk',
    fabric: 'Pure Mulberry Silk & Zari',
    price: 18500,
    badge: 'Bestseller',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Muhurtham Crimson Bridal Silk',
    category: 'Bridal',
    fabric: 'Heavy Kanchipuram Bridal Zari',
    price: 26900,
    badge: 'Bridal Pick',
    image:
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Peacock Motif Soft Silk Saree',
    category: 'Soft Silk',
    fabric: 'Lightweight Pure Soft Silk',
    price: 9800,
    badge: 'New Arrival',
    image:
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Temple Border Chettinad Cotton',
    category: 'Cotton',
    fabric: '100% Handloom Pure Cotton',
    price: 2450,
    badge: 'Daily Elegance',
    image:
      'https://images.unsplash.com/photo-1609748340878-7d4b3c0b3b7e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Zari Brocade Banarasi Silk',
    category: 'Bridal',
    fabric: 'Banarasi Katan Silk',
    price: 15400,
    badge: 'Festive',
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Pastel Floral Organza Designer',
    category: 'Fancy',
    fabric: 'Silk Organza with Sequence',
    price: 6200,
    badge: 'Trending',
    image:
      'https://images.unsplash.com/photo-1610030469668-8e9f641aaf02?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Emerald & Gold Kanchipuram Pattu',
    category: 'Kanchipuram Silk',
    fabric: 'Pure Handwoven Silk',
    price: 21000,
    badge: 'Heritage',
    image:
      'https://images.unsplash.com/photo-1617627143233-46df73222b98?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Kalamkari Printed Soft Silk',
    category: 'Soft Silk',
    fabric: 'Pure Soft Silk',
    price: 8400,
    badge: null,
    image:
      'https://images.unsplash.com/photo-1583391733981-8b530b760347?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    name: 'Sungudi & Zari Border Cotton',
    category: 'Cotton',
    fabric: 'Madurai Sungudi Cotton',
    price: 1850,
    badge: 'Comfort Wear',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
  },
];

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getWhatsAppEnquiryUrl(sareeName) {
  const message = encodeURIComponent(
    `Hello VIJAY TEX! I would like to enquire about "${sareeName}". Please share availability and more details.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}
