import { Heart, Leaf, Sparkles, Star, Sun, type LucideIcon } from 'lucide-react'

// The free starter set. Kept to 5 so picking one stays a small decision;
// custom icons are a paid-membership feature (stubbed in v1).
export const CELEBRATION_ICONS: { id: string; label: string; Icon: LucideIcon }[] = [
  { id: 'sun', label: 'Sunshine', Icon: Sun },
  { id: 'sparkles', label: 'Sparkles', Icon: Sparkles },
  { id: 'star', label: 'Star', Icon: Star },
  { id: 'heart', label: 'Heart', Icon: Heart },
  { id: 'leaf', label: 'Leaf', Icon: Leaf },
]

export function iconFor(id: string): LucideIcon {
  return CELEBRATION_ICONS.find((i) => i.id === id)?.Icon ?? Sparkles
}
