import { Home, MessageSquare, User, Video } from 'lucide-react'

export type NavTab = 'home' | 'programs' | 'community' | 'profile'

interface BottomNavProps {
  activeTab: NavTab
  onTabChange: (tab: NavTab) => void
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'programs', label: 'Programs', icon: Video },
  { id: 'community', label: 'Community', icon: MessageSquare },
  { id: 'profile', label: 'More', icon: User },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="relative z-30 grid h-14 shrink-0 grid-cols-4 border-t border-neutral-100 bg-white px-2"
    >
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = activeTab === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => onTabChange(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className="relative flex flex-col items-center justify-center gap-0.5 transition-colors focus:outline-none"
          >
            {/* CalmConnect pink downward triangle indicator */}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute top-0 h-0 w-0 border-x-[7px] border-t-[7px] border-x-transparent border-t-[#E14C94]"
              />
            )}
            <Icon
              className={`h-[22px] w-[22px] transition-transform ${
                isActive
                  ? 'scale-105 stroke-[#E14C94] stroke-[2.1]'
                  : 'stroke-[#1f1f24] stroke-[1.75]'
              }`}
            />
            <span
              className={`text-[10px] font-medium leading-none ${
                isActive ? 'text-[#E14C94]' : 'text-neutral-500'
              }`}
            >
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
