import { site, whatsappLink } from '../data/site'

const labels = {
  name: 'Name',
  phone: 'Phone',
  email: 'Email',
  service: 'Trip type',
  pickup: 'Pick-up',
  destination: 'Destination / Package',
  date: 'Travel date',
  returnDate: 'Return date',
  passengers: 'Passengers',
  vehicle: 'Vehicle',
  message: 'Message',
}

export function enquiryToText(data) {
  const lines = Object.entries(labels)
    .filter(([key]) => data[key])
    .map(([key, label]) => `${label}: ${data[key]}`)
  return `Hello ${site.name}, I'd like a trip quote.\n\n${lines.join('\n')}`
}

export function enquiryWhatsappLink(data) {
  return whatsappLink(enquiryToText(data))
}

/**
 * Sends the enquiry to the backend when VITE_ENQUIRY_API is configured.
 * Returns { sent: true } on success, { sent: false } when no API is configured.
 * Throws on network/server errors so the UI can offer WhatsApp instead.
 */
export async function submitEnquiry(data) {
  if (!site.enquiryApi) return { sent: false }
  const res = await fetch(site.enquiryApi, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Request failed (${res.status})`)
  }
  return { sent: true }
}
