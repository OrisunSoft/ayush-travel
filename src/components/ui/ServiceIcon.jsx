import { Bus, CalendarDays, Gem, Landmark, Mountain, Palmtree, Plane, Users } from 'lucide-react'

const icons = { Bus, CalendarDays, Gem, Landmark, Mountain, Palmtree, Plane, Users }

export default function ServiceIcon({ name, className = 'size-6' }) {
  const Icon = icons[name] || Bus
  return <Icon className={className} aria-hidden strokeWidth={1.6} />
}
