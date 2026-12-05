// Central business details. Values come from .env (VITE_*) with safe defaults,
// so the owner can update contact info without touching components.
const env = import.meta.env

const phone = env.VITE_PHONE || '8999229320'
const alternatePhone = '8805041826'

export const site = {
  name: 'Ayush Travels',
  tagline: 'Your Trusted Travel Partner in Pune',
  motto: 'Travel Together, Explore More',
  phone,
  phoneDisplay: `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`,
  phoneHref: `tel:+91${phone}`,
  alternatePhone,
  alternatePhoneDisplay: `+91 ${alternatePhone.slice(0, 5)} ${alternatePhone.slice(5)}`,
  alternatePhoneHref: `tel:+91${alternatePhone}`,
  whatsapp: env.VITE_WHATSAPP || `91${phone}`,
  email: env.VITE_EMAIL || 'aayushddoiphode@gmail.com',
  area: 'Kothrud, Pune',
  address: 'Kothrud, Pune, Maharashtra, India',
  hours: 'Open all days · Bookings by phone & WhatsApp',
  googleBusinessUrl: env.VITE_GOOGLE_BUSINESS_URL || 'https://share.google/oE5SZuHszggX0W9OM',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Ayush%20Travels%20Kothrud%20Pune&z=14&output=embed',
  mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayush+Travels+Kothrud+Pune',
  enquiryApi: env.VITE_ENQUIRY_API || '',
  // Facebook is a placeholder until the real page is set in .env (VITE_FACEBOOK_URL).
  socials: [
    { name: 'Facebook', url: env.VITE_FACEBOOK_URL || 'https://www.facebook.com/' },
    { name: 'Instagram', url: env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/aayushddoiphode?rpxt=MWhyajZjZHBjcWF4ZA==' },
    { name: 'YouTube', url: env.VITE_YOUTUBE_URL },
  ].filter((s) => s.url),
  credit: { company: 'OrisunSoft', url: 'https://www.orisunsoft.com/' },
}

export function whatsappLink(message) {
  const text = message || `Hello ${site.name}, I would like to enquire about a trip.`
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/bus-services', label: 'Bus Services' },
  { to: '/tour-packages', label: 'Tour Packages' },
  // Shown in the mobile menu and footer; kept out of the desktop bar to keep it uncluttered.
  { to: '/routes-fares', label: 'Routes & Fares', desktop: false },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]
