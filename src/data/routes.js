// Routes & fare chart — ADMIN-EDITABLE.
//
// Outstation per-km tariff, one row per seater option (slugs match fleet.js
// `seaters`). Set `nonAc` and/or `ac` in ₹ per km, or `range: [min, max]`.
// Set a value to null to show "On request" instead.
// Rates follow the Pune market tariff published by Shree Travels, Kothrud
// (fare card dated 04/02/2026) — review and adjust to Ayush Travels' own rates.

export const faresUpdatedOn = '25 Oct 2026'
export const minKmPerDay = 300

export const rateChart = [
  { slug: '12-seater-tempo-traveller', vehicleId: 'tempo', label: '12 Seater Tempo Traveller', seats: '12 pushback', nonAc: 22, ac: 25 },
  { slug: '17-seater-tempo-traveller', vehicleId: 'tempo', label: '17 Seater Tempo Traveller', seats: '17 + 1 pushback', nonAc: 22, ac: 25 },
  { slug: '13-seater-urbania', vehicleId: 'urbania', label: '13 Seater Force Urbania', seats: '13 + 1 luxury AC', ac: 32 },
  { slug: '17-seater-urbania', vehicleId: 'urbania', label: '17 Seater Force Urbania', seats: '17 + 1 luxury AC', ac: 32 },
  { slug: '20-seater-mini-bus', vehicleId: 'minibus', label: '20 Seater Mini Bus', seats: '20 pushback', nonAc: 25, ac: 28 },
  { slug: '25-seater-bus', vehicleId: 'bus', label: '25 Seater Bus', seats: '25 pushback', nonAc: 32, ac: 37 },
]

// Shown under the rate chart.
export const fareRules = [
  { title: 'Minimum billing', text: `Outstation trips are billed for a minimum of ${minKmPerDay} km per day. Fixed packages apply on some routes.` },
  { title: 'Kilometres & time', text: 'Distance and time are counted from our garage in Kothrud and back to the garage.' },
  { title: 'Not included', text: 'Toll, parking, state entry / border tax, permits and GST are extra, paid at actuals.' },
  { title: 'Driver', text: 'Driver food is extra depending on the place of travel.' },
  { title: 'Advance', text: '50% advance confirms the booking, at least 2 days before the trip.' },
  { title: 'Luggage', text: 'Passengers are responsible for their own luggage and belongings.' },
]

const inr = (n) => `₹${n.toLocaleString('en-IN')}`

/** "₹22/km Non-AC · ₹25/km AC", "₹32/km AC", "₹12–₹20/km" or "On request". */
export function rateText(r) {
  if (!r) return 'On request'
  if (r.range) return `${inr(r.range[0])}–${inr(r.range[1])}/km`
  const parts = []
  if (r.nonAc) parts.push(`${inr(r.nonAc)}/km Non-AC`)
  if (r.ac) parts.push(`${inr(r.ac)}/km AC`)
  return parts.join(' · ') || 'On request'
}

/** Minimum day billing, e.g. "₹6,600 / ₹7,500". */
export function minDayText(r) {
  if (!r) return '—'
  const vals = r.range ? [r.range[0]] : [r.nonAc, r.ac].filter(Boolean)
  return vals.length ? vals.map((v) => inr(v * minKmPerDay)).join(' / ') + (r.range ? ' onwards' : '') : '—'
}

/** Lowest per-km rate for a vehicle type, for "from ₹X/km" labels. */
export function fromRate(vehicleId) {
  const vals = rateChart.filter((r) => r.vehicleId === vehicleId).flatMap((r) => (r.range ? [r.range[0]] : [r.nonAc, r.ac])).filter(Boolean)
  return vals.length ? `From ${inr(Math.min(...vals))}/km` : 'On request'
}

export const rateFor = (slug) => rateChart.find((r) => r.slug === slug)

// Approximate one-way road distance from Kothrud, Pune. Typical drive time
// assumes normal traffic and is for planning only. Routes with `page: true`
// get their own page at /routes/<id>.
export const routes = [
  {
    id: 'pune-to-mumbai',
    to: 'Mumbai',
    km: 150,
    time: '3 – 4 hrs',
    type: 'City',
    page: true,
    via: 'Mumbai–Pune Expressway',
    stops: ['Lonavala food court', 'Khandala ghat viewpoint', 'Navi Mumbai / Vashi'],
    text: 'Drop-offs, round trips and Mumbai darshan by tempo traveller, Urbania or bus. The expressway makes this one of the quickest intercity drives in India.',
    detail: 'Say whether you need a one-way drop, a round trip with waiting, or a full darshan day. Friday evenings and Sunday nights are slower — we set the start from your meeting time, not a round number.',
  },
  {
    id: 'pune-to-mumbai-airport',
    destination: 'mumbai',
    to: 'Mumbai Airport',
    km: 160,
    time: '3.5 – 4 hrs',
    type: 'Airport',
    page: true,
    via: 'Mumbai–Pune Expressway',
    stops: ['Terminal 1 (domestic)', 'Terminal 2 (domestic & international)'],
    text: 'Reach CSMIA in time for your flight. We plan departure time around expressway traffic and your check-in window.',
    detail: 'Tell us T1 or T2 and the flight time. Night arrivals are normal: the driver waits at the stated bay. This is a different quote from a generic Mumbai city drop.',
  },
  {
    id: 'pune-to-lonavala',
    to: 'Lonavala',
    km: 65,
    time: '1.5 hrs',
    type: 'Hill Station',
    page: true,
    via: 'Old Mumbai–Pune Highway (NH48)',
    stops: ['Talegaon', 'Karla caves', 'Lonavala market'],
    text: 'The quickest hill-station drive from Pune — perfect for a day out or a weekend at a resort.',
    detail: 'Old highway for caves and market; expressway if you only need the resort. Weekend mornings fill the climb — we start around 6:30 am from Pune.',
  },
  {
    id: 'pune-to-mahabaleshwar',
    to: 'Mahabaleshwar',
    km: 120,
    time: '3 hrs',
    type: 'Hill Station',
    page: true,
    via: 'Satara road and Wai',
    stops: ['Khambatki ghat', 'Wai (Dholya Ganpati)', 'Panchgani'],
    text: 'A scenic drive through Khambatki ghat and Wai up to Panchgani and Mahabaleshwar.',
    detail: 'Two days is kinder than a same-day rush. Wai is a natural halt. Tell us the hotel name so the ghat drop is at the gate, not a random stand.',
  },
  {
    id: 'pune-to-shirdi',
    to: 'Shirdi',
    km: 185,
    time: '4.5 – 5 hrs',
    type: 'Pilgrimage',
    page: true,
    via: 'Ahilyanagar (Nagar) road',
    stops: ['Ranjangaon Ganpati', 'Shani Shingnapur (add-on)', 'Shirdi Sai Baba Samadhi Mandir'],
    text: 'Sai Baba darshan with an optional stop at Shani Shingnapur. Day trips and overnight stays both work well.',
    detail: 'Leave by 4:30–5:00 am for a same-day yatra. Thursdays and festivals need more queue time. Ranjangaon Ganpati is an optional halt on the Nagar road.',
  },
  {
    id: 'pune-to-nashik',
    to: 'Nashik',
    km: 210,
    time: '5 hrs',
    type: 'City',
    page: true,
    via: 'Nashik Phata – Sangamner',
    stops: ['Sangamner', 'Trimbakeshwar Jyotirlinga', 'Panchavati & Ramkund'],
    text: 'Temple town, vineyards and the Trimbakeshwar Jyotirlinga — combine Nashik with Shirdi for a two-day circuit.',
    detail: 'PCMC pick-ups sit on this highway. Mondays at Trimbakeshwar are busy. Saptashrungi is a half-day add-on, not a quick detour.',
  },
  {
    id: 'pune-to-kolhapur',
    to: 'Kolhapur',
    km: 230,
    time: '4 – 4.5 hrs',
    type: 'Pilgrimage',
    page: true,
    via: 'Pune–Bengaluru Highway (NH48)',
    stops: ['Satara', 'Karad', 'Shri Mahalaxmi temple'],
    text: 'A smooth highway drive to Ambabai Mahalaxmi, Jyotiba and Panhala, plus Kolhapur’s famous food.',
    detail: 'NH48 is a clean four-hour run. Two days cover Jyotiba and Panhala without rushing. This road also continues to Ganpatipule and Goa.',
  },
  {
    id: 'pune-to-pandharpur',
    to: 'Pandharpur',
    km: 205,
    time: '4 – 4.5 hrs',
    type: 'Pilgrimage',
    page: true,
    via: 'Saswad – Phaltan or Indapur',
    stops: ['Jejuri Khandoba (optional)', 'Chandrabhaga ghats', 'Shri Vitthal–Rukmini temple'],
    text: 'Vitthal darshan by tempo traveller, Urbania or bus. We plan around Ekadashi crowds and road diversions.',
    detail: 'Hadapsar and Magarpatta join Solapur Road directly. Ashadhi and Kartiki need an overnight. We follow the diversion that is open that day.',
  },
  {
    id: 'pune-to-goa',
    to: 'Goa',
    km: 450,
    time: '9 – 10 hrs',
    type: 'Beach',
    page: true,
    via: 'Kolhapur and Amboli ghat',
    stops: ['Satara', 'Kolhapur', 'Amboli ghat', 'North Goa'],
    text: 'A long but beautiful road trip to Goa. Inter-state permit and tolls are included in your quote.',
    detail: 'Nine to ten hours via Kolhapur and Amboli. We prefer a daylight ghat and a rest for the driver on arrival. Three or four nights in Goa, not a 48-hour dash.',
  },
  {
    id: 'pune-to-sambhajinagar',
    destination: 'ellora',
    to: 'Ellora / Sambhajinagar',
    km: 260,
    time: '5.5 – 6 hrs',
    type: 'Heritage',
    page: true,
    via: 'Ahilyanagar – Newasa',
    stops: ['Ahilyanagar', 'Daulatabad fort', 'Ellora caves', 'Grishneshwar'],
    text: 'Gateway to Ajanta, Ellora and Grishneshwar — ideal as a 2–3 day heritage trip.',
    detail: 'Ajanta is closed Mondays, Ellora Tuesdays — hotel nights are planned around that. Kharadi pick-ups sit well on the Nagar road.',
  },
  { id: 'pune-airport', to: 'Pune Airport (Lohegaon)', km: 20, time: '45 min – 1 hr', type: 'Airport' },
  {
    id: 'pune-to-bhimashankar',
    to: 'Bhimashankar',
    km: 110,
    time: '3 hrs',
    type: 'Pilgrimage',
    page: true,
    via: 'Rajgurunagar – ghat road',
    stops: ['Rajgurunagar', 'Ghat section', 'Bhimashankar temple'],
    text: 'Jyotirlinga darshan through forested ghats. Leave Pune early; Mondays and Shravan need extra queue time.',
    detail: 'The last ghat is narrow — a 12-seater is often easier than a full bus. Same-day return needs a 4:30–5:00 am Pune start. Overnight in Shravan.',
  },
  {
    id: 'pune-to-alibaug',
    to: 'Alibaug',
    km: 140,
    time: '3.5 hrs',
    type: 'Beach',
    page: true,
    via: 'Mumbai–Pune Expressway and coastal road',
    stops: ['Khopoli / Pen', 'Alibaug beach', 'Kolaba fort'],
    text: 'The nearest beach weekend from Pune. Plan Kolaba fort around low tide if you want to walk across.',
    detail: 'Expressway then Pen–Alibaug. Baner and Hinjewadi start well. Kashid is quieter than the main promenade; Murud needs a second day.',
  },
  {
    id: 'pune-to-ganpatipule',
    to: 'Ganpatipule',
    km: 310,
    time: '7 hrs',
    type: 'Beach',
    page: true,
    via: 'Kolhapur and Konkan ghats',
    stops: ['Satara', 'Kolhapur', 'Ganpatipule temple & beach'],
    text: 'A full-day Konkan drive to the Swayambhu Ganpati on the beach. Two or three nights is more comfortable than a dash.',
    detail: 'Allow a full daylight day Pune to the coast. We do not recommend a same-day return. Kolhapur is the natural lunch or overnight halt.',
  },
].map((r) => ({ from: 'Pune', ...r }))
