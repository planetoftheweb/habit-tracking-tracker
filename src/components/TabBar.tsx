import { House, Settings as SettingsIcon, Sparkles } from 'lucide-react'

const TABS = [
  { hash: '#/today', label: 'Today', Icon: House },
  { hash: '#/wins', label: 'Wins', Icon: Sparkles },
  { hash: '#/settings', label: 'Settings', Icon: SettingsIcon },
]

function activeTab(route: string): string {
  if (route.startsWith('#/wins')) return '#/wins'
  if (route.startsWith('#/settings') || route.startsWith('#/edit')) return '#/settings'
  return '#/today'
}

export default function TabBar({ route }: { route: string }) {
  const active = activeTab(route)
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map(({ hash, label, Icon }) => (
        <a key={hash} href={hash} aria-current={active === hash ? 'page' : undefined}>
          <span className="tab-pill">
            <Icon size={20} strokeWidth={1.75} aria-hidden />
          </span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
