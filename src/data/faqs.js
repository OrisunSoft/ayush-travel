import { site } from './site'

// Shared answers reused across pages. Kept factual: no prices or claims that
// Ayush Travels has not confirmed.
const booking = {
  q: 'How do I book?',
  a: `Call ${site.phoneDisplay}, message us on WhatsApp or send the enquiry form with your date, pick-up point and group size. We confirm availability and share a quote, and the booking is final once we confirm it with you.`,
}
const fare = {
  q: 'How is the fare calculated?',
  a: 'Outstation fares usually depend on the vehicle, total kilometres, number of days and the route. Tolls, parking, state permits and driver allowance may be extra. We share a clear quote before you confirm, so there are no surprises.',
}
const payment = {
  q: 'Do I pay online on this website?',
  a: `No. This website does not take payments or card details. Payment terms are shared with your quote and handled directly with ${site.name}.`,
}
const pickup = {
  q: 'Do you offer pick-up from my home?',
  a: `Yes — we pick up from your home, office, hotel, station or airport anywhere in Pune and PCMC. Our base is in ${site.area}.`,
}

export const faqs = {
  general: [
    booking,
    fare,
    { q: 'Which vehicles do you have?', a: 'Tempo travellers (12/17 seats), Force Urbania (13/17), mini bus (20) and a 25-seater bus.' },
    pickup,
    { q: 'Can you arrange more than one vehicle?', a: 'Yes. For weddings, corporate events and large groups we can coordinate several vehicles on one schedule.' },
    payment,
  ],
  fleet: [
    { q: 'Which vehicle should I book for my group?', a: 'Up to 12 people: 12-seater tempo traveller or 13-seater Urbania. Around 13–17: 17-seater traveller or Urbania. Around 18–20: mini bus. Around 21–25: 25-seater bus. Count children and luggage — we will confirm the fit when you enquire.' },
    { q: 'What is the difference between a tempo traveller and a Force Urbania?', a: 'Both seat similar numbers. A tempo traveller is the practical choice for yatras and school-style groups. A Force Urbania has a taller, quieter cabin and individual seats — better for families with elders, clients and premium trips.' },
    { q: 'Do all vehicles come with a driver?', a: 'Yes. Every hire includes a chauffeur. Fuel is part of the per-km quote. Tolls, parking, permits and driver meals are extra and listed in the quote.' },
    booking,
    fare,
    pickup,
    payment,
  ],
  vehicle: (name) => [
    { q: `How many people fit in the ${name}?`, a: 'Seating is listed on this page. Please count every passenger, including children, and keep space for luggage — tell us your group size and we’ll confirm the right fit.' },
    fare,
    { q: `Is the ${name} available for outstation trips?`, a: 'Yes, for one-way, round-trip and multi-day tours across Maharashtra and to neighbouring states. Inter-state permits are mentioned in your quote.' },
    booking,
    payment,
  ],
  tour: (title) => [
    { q: `Can the ${title} itinerary be changed?`, a: 'Yes. The plan on this page is a suggestion — we can add or remove stops, change the pace or extend the number of days.' },
    { q: 'What is included in the price?', a: 'Every package is quoted for your group. The quote clearly mentions what is included (vehicle, driver, fuel, tolls, permits) and what is not, such as hotels, meals and entry tickets.' },
    { q: 'Which vehicle should we take?', a: 'It depends on your group size and luggage. Suggested vehicles are listed on this page; we will recommend the best option when you enquire.' },
    booking,
  ],
  route: (to) => [
    { q: `How long does Pune to ${to} take?`, a: 'Drive time on this page is approximate and assumes normal traffic. Weekends, festivals and monsoon can add time — we plan departure accordingly.' },
    { q: `Do you offer one-way trips to ${to}?`, a: 'One-way and round trips can both be arranged. Ask for both options and we will quote whichever suits you.' },
    fare,
    booking,
  ],
  area: (name) => [
    { q: `Do you pick up from ${name}?`, a: `Yes. We pick up from homes, offices, hotels and societies in ${name} for local, airport and outstation trips.` },
    booking,
    fare,
    payment,
  ],
  service: (title) => [
    { q: `How early should I book ${title.toLowerCase()}?`, a: 'As early as you can, especially for weekends, festivals, wedding season and large vehicles. Same-day requests are handled based on availability — call us directly.' },
    booking,
    fare,
    pickup,
  ],
}
