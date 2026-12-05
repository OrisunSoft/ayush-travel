// Pune localities we pick up from. Each gets a page at /areas/<id>.
export const areas = [
  {
    id: 'kothrud',
    name: 'Kothrud',
    home: true,
    landmarks: ['Karve Road', 'Paud Road', 'MIT college area', 'Chandani Chowk', 'Kothrud Depot'],
    text: 'Kothrud is home base for Ayush Travels, so pick-ups here are the quickest to arrange — from Karve Road and Paud Road to Chandani Chowk and the Mumbai–Bengaluru bypass.',
    guide: [
      'Ayush Travels is based in Kothrud, so this is the fastest area for a morning dispatch. Karve Road, Paud Road, MIT, Chandani Chowk and Kothrud Depot are regular pick-up points for families, colleges and wedding groups.',
      'Outstation trips to Lonavala, Mahabaleshwar, Bhimashankar and the expressway all leave cleanly from this side of the city. Tell us the building or society name and the vehicle waits at the gate.',
      'Same-day airport drops, tempo traveller hire and 25-seater buses are all booked from this office — you deal with us directly, not a middleman.',
      'Give the society name and a gate time. The vehicle waits there. Local Pune drops, Mumbai airport and outstation yatras are all dispatched from this side of the city.',
    ],
    related: [
      { to: '/destinations/lonavala', kicker: 'From Kothrud', title: 'Lonavala day trip', text: 'About 65 km — the usual first hill outing we run from Karve and Paud Road.' },
      { to: '/destinations/mahabaleshwar', kicker: 'From Kothrud', title: 'Mahabaleshwar weekend', text: 'Ghat drive via Wai with Urbania or traveller pick-up from your society.' },
      { to: '/destinations/bhimashankar', kicker: 'From Kothrud', title: 'Bhimashankar darshan', text: 'Early Jyotirlinga start from Kothrud, planned around temple queues.' },
    ],
  },
  {
    id: 'hinjewadi',
    name: 'Hinjewadi',
    landmarks: ['Rajiv Gandhi Infotech Park Phase 1–3', 'Wakad bridge', 'Maan', 'Marunji'],
    text: 'Corporate trips, team outings and airport runs for the Hinjewadi IT park — with easy access to the expressway for Lonavala and Mumbai.',
    guide: [
      'Hinjewadi Phase 1–3, Maan and Marunji generate a lot of office outings, client pick-ups and Mumbai airport runs. The expressway is close, so Lonavala and Mumbai are the natural outstation routes from here.',
      'We time corporate buses around shift end and hotel check-in, not a generic 8 am slot. Force Urbania is the usual choice for leadership offsites; a 25-seater covers larger teams.',
      'Share the office gate or hotel name. Drivers know the IT park one-ways and will wait at the bay you specify.',
    ],
    related: [
      { to: '/destinations/lonavala', kicker: 'From Hinjewadi', title: 'Lonavala & Khandala', text: 'The shortest hill outing from the IT park — ideal for a Friday team day.' },
      { to: '/routes/pune-to-mumbai-airport', kicker: 'Airport', title: 'Mumbai Airport transfer', text: 'Expressway run timed to your check-in, in traveller or Urbania.' },
      { to: '/services/corporate-travel', kicker: 'Service', title: 'Corporate travel', text: 'Offsites, airport desks and recurring office transport from Hinjewadi.' },
    ],
  },
  {
    id: 'baner-balewadi',
    name: 'Baner & Balewadi',
    landmarks: ['Baner Road', 'Balewadi High Street', 'Shree Shiv Chhatrapati Sports Complex', 'Sus Road'],
    text: 'Family weekend trips, event travel and airport transfers from Baner, Balewadi and Sus Road.',
    guide: [
      'Baner, Balewadi High Street and Sus Road are family and event-heavy: weekend hill trips, sports-complex functions and hotel guest transfers.',
      'Alibaug and Lonavala are the two most booked leisure routes from this belt. Wedding guest movement around Balewadi lawns is planned with a printed run-sheet, not last-minute calls.',
      'Pick-up is at the society porch or hotel lobby. Urbania for mixed ages; mini bus when two families travel together.',
    ],
    related: [
      { to: '/destinations/alibaug', kicker: 'From Baner', title: 'Alibaug beach weekend', text: 'Closest coast from the Baner–Balewadi side of Pune.' },
      { to: '/destinations/lonavala', kicker: 'From Baner', title: 'Lonavala day out', text: 'Hill viewpoints and caves with a morning pick-up from Baner Road.' },
      { to: '/services/wedding-transportation', kicker: 'Events', title: 'Wedding guest transport', text: 'Hotel-to-venue coaches for functions around Balewadi and Baner.' },
    ],
  },
  {
    id: 'wakad',
    name: 'Wakad',
    landmarks: ['Wakad Chowk', 'Dange Chowk', 'Pimple Saudagar', 'Rahatani'],
    text: 'Pick-ups across Wakad, Pimple Saudagar and Rahatani for outstation trips, office travel and group tours.',
    guide: [
      'Wakad, Dange Chowk, Pimple Saudagar and Rahatani sit between Hinjewadi and PCMC. Families here often book the same traveller for a Shirdi yatra and a later Lonavala weekend.',
      'Morning dispatch toward the expressway or Nashik road is straightforward. We avoid the worst Chowk congestion by agreeing a gate time, not a vague “around eight”.',
      '12- and 17-seater travellers are the usual fit. Say if luggage is heavy — we will not put suitcases in the aisle.',
    ],
    related: [
      { to: '/destinations/lonavala', kicker: 'From Wakad', title: 'Lonavala', text: 'Quick ghat day from Wakad Chowk via the expressway.' },
      { to: '/routes/pune-to-shirdi', kicker: 'Yatra', title: 'Pune to Shirdi', text: 'Sai Baba darshan with home pick-up from Pimple Saudagar or Wakad.' },
      { to: '/areas/hinjewadi', kicker: 'Nearby', title: 'Hinjewadi pick-ups', text: 'Same west-Pune dispatch if your office is in the IT park.' },
    ],
  },
  {
    id: 'kharadi',
    name: 'Kharadi',
    landmarks: ['EON IT Park', 'World Trade Center Pune', 'Kharadi bypass', 'Wagholi'],
    text: 'Corporate transport and airport transfers from Kharadi’s IT parks, just minutes from Pune Airport.',
    guide: [
      'Kharadi, EON IT Park and Wagholi are close to Pune Airport, so Lohegaon transfers and outstation starts toward Ahmednagar–Shirdi or Sambhajinagar are common.',
      'Corporate coaches for offsites, and family travellers for Ellora or Shirdi, both leave from this east side without crossing the whole city first.',
      'Share the tower or society name. We use the Kharadi bypass rather than forcing a busy through-road when traffic is heavy.',
    ],
    related: [
      { to: '/destinations/ellora', kicker: 'From Kharadi', title: 'Ajanta & Ellora', text: 'Heritage road via Ahilyanagar — a natural direction from east Pune.' },
      { to: '/routes/pune-to-shirdi', kicker: 'Yatra', title: 'Pune to Shirdi', text: 'Nagar road darshan trip with pick-up from EON or Wagholi.' },
      { to: '/areas/viman-nagar', kicker: 'Nearby', title: 'Viman Nagar & airport', text: 'Hotel and airport guest transfers next door to Kharadi.' },
    ],
  },
  {
    id: 'hadapsar-magarpatta',
    name: 'Hadapsar & Magarpatta',
    landmarks: ['Magarpatta City', 'Amanora', 'Hadapsar Gadital', 'Solapur Road'],
    text: 'Trips from Hadapsar and Magarpatta — conveniently placed on Solapur Road for Pandharpur, Tuljapur and Solapur.',
    guide: [
      'Hadapsar, Magarpatta and Amanora sit on Solapur Road — the right side of Pune for Pandharpur, Tuljapur, Solapur and Kolhapur. You do not need to cross to Kothrud first unless you want to.',
      'Society pick-ups inside Magarpatta and Amanora are timed at the assigned gate. Wedding lawns on this belt get guest coaches with a simple hotel list.',
      'A 17-seater or mini bus is typical for family yatras; a 25-seater for larger pandharpur groups around Ekadashi.',
    ],
    related: [
      { to: '/destinations/pandharpur', kicker: 'From Hadapsar', title: 'Pandharpur', text: 'Vitthal darshan straight down Solapur Road from Magarpatta.' },
      { to: '/destinations/kolhapur', kicker: 'From Hadapsar', title: 'Kolhapur Mahalaxmi', text: 'Highway yatra that starts cleanly from this side of the city.' },
      { to: '/services/wedding-transportation', kicker: 'Events', title: 'Wedding transport', text: 'Guest pick-ups across Magarpatta, Amanora and nearby lawns.' },
    ],
  },
  {
    id: 'viman-nagar',
    name: 'Viman Nagar & Koregaon Park',
    landmarks: ['Pune Airport', 'Phoenix Marketcity', 'Koregaon Park', 'Kalyani Nagar'],
    text: 'Airport pick-ups and drops, hotel transfers and wedding guest travel around Viman Nagar, Kalyani Nagar and Koregaon Park.',
    guide: [
      'Viman Nagar, Koregaon Park and Kalyani Nagar mix airport hotels, wedding venues and resident families. Lohegaon pick-ups, KP hotel drops and guest shuttles are the daily pattern.',
      'We wait in the official airport bay or hotel porch — not on a random inner road. For weddings, one Urbania plus a bus often covers both elders and the larger guest list.',
      'Outstation trips from here often head to Shirdi, Ellora or Mahabaleshwar after a night in a KP hotel.',
    ],
    related: [
      { to: '/services/airport-transfers', kicker: 'Airport', title: 'Pune Airport transfers', text: 'Lohegaon pick-up and drop in traveller or Urbania, timed to the flight.' },
      { to: '/destinations/mahabaleshwar', kicker: 'From KP', title: 'Mahabaleshwar', text: 'Hill weekend after a Koregaon Park hotel stay.' },
      { to: '/routes/pune-to-shirdi', kicker: 'Yatra', title: 'Pune to Shirdi', text: 'Darshan trip with airport-hotel or Viman Nagar society pick-up.' },
    ],
  },
  {
    id: 'pimpri-chinchwad',
    name: 'Pimpri-Chinchwad (PCMC)',
    landmarks: ['Pimpri', 'Chinchwad', 'Akurdi', 'Nigdi', 'Bhosari MIDC'],
    text: 'Buses, tempo travellers and Urbania vans for families, schools and industries across Pimpri, Chinchwad, Nigdi and Bhosari.',
    guide: [
      'PCMC — Pimpri, Chinchwad, Akurdi, Nigdi and Bhosari MIDC — books school picnics, factory group travel and family yatras. Nashik, Shirdi and Lonavala are the three most used highways from this belt.',
      'Industrial groups often need a 25-seater with a clear reporting time at the gate. Families prefer a 12- or 17-seater from the society.',
      'We treat PCMC as a first-class pick-up, not an add-on to a Pune-city quote. Distance is still counted garage to garage from Kothrud, and we say so in the estimate.',
    ],
    related: [
      { to: '/destinations/lonavala', kicker: 'From PCMC', title: 'Lonavala', text: 'Hill day via the expressway from Nigdi or Chinchwad.' },
      { to: '/routes/pune-to-nashik', kicker: 'Route', title: 'Pune to Nashik', text: 'Trimbakeshwar and city trip that starts naturally from PCMC.' },
      { to: '/routes/pune-to-shirdi', kicker: 'Yatra', title: 'Pune to Shirdi', text: 'Sai Baba darshan with factory or society pick-up in Bhosari or Akurdi.' },
    ],
  },
]
