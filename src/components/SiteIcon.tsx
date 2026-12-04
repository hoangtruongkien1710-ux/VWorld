import {
  Car, ChevronLeft, ChevronRight, Cog, Factory, FileText, GraduationCap, Mail, MapPin,
  MessagesSquare, Pause, Phone, Play, School, Wrench, Zap, type LucideIcon,
} from 'lucide-react'

const icons = {
  study: GraduationCap,
  documents: FileText,
  chat: MessagesSquare,
  left: ChevronLeft,
  right: ChevronRight,
  pause: Pause,
  play: Play,
  school: School,
  factory: Factory,
  bolt: Zap,
  car: Car,
  tools: Wrench,
  metal: Cog,
  pin: MapPin,
  phone: Phone,
  mail: Mail,
} satisfies Record<string, LucideIcon>

export function SiteIcon({ name, size = 24 }: { name: keyof typeof icons; size?: number }) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" size={size} strokeWidth={1.75} />
}
