import type { ReactNode } from 'react'
import { Wifi } from 'lucide-react'

interface MobileFrameProps {
  children: ReactNode
  bottomNav?: ReactNode
  statusBarTone?: 'light' | 'dark'
  statusBarBgClass?: string
}

export function MobileFrame({
  children,
  bottomNav,
  statusBarBgClass = 'bg-transparent',
}: MobileFrameProps) {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#dfe4f4] via-[#d3d9ee] to-[#e6dff2] sm:p-6">
      {/* Subtle CalmConnect-style ambient wave & dot accents on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-40 sm:block"
        style={{
          backgroundImage:
            'radial-gradient(#9ca8d6 1.25px, transparent 1.25px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* iPhone Mobile Frame */}
      <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-white sm:h-[844px] sm:max-h-[92dvh] sm:w-[390px] sm:rounded-[48px] sm:border-[10px] sm:border-[#141418] sm:shadow-[0_32px_90px_-15px_rgba(32,25,74,0.38)]">
        {/* iOS Status Bar + Dynamic Island (desktop frame only) */}
        <header
          className={`relative z-30 hidden h-12 shrink-0 items-center justify-between px-7 pt-2 select-none sm:flex ${statusBarBgClass}`}
        >
          <span className="text-[13px] font-semibold tracking-tight text-[#141418]">
            9:41
          </span>

          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-2.5 h-[26px] w-[104px] -translate-x-1/2 rounded-full bg-[#111114] shadow-inner" />

          {/* Signal, Wifi, Battery */}
          <div className="flex items-center gap-1.5 text-[#141418]">
            <div className="flex items-end gap-[1.5px]">
              <span className="h-1 w-[2.5px] rounded-[0.5px] bg-current" />
              <span className="h-1.5 w-[2.5px] rounded-[0.5px] bg-current" />
              <span className="h-2 w-[2.5px] rounded-[0.5px] bg-current" />
              <span className="h-2.5 w-[2.5px] rounded-[0.5px] bg-current" />
            </div>
            <Wifi className="h-3.5 w-3.5 stroke-[2.2]" />
            <div className="flex items-center">
              <div className="flex h-3 w-5 items-center rounded-[3px] border border-current p-[1.5px]">
                <div className="h-full w-full rounded-[1px] bg-current" />
              </div>
              <div className="ml-[1px] h-1.5 w-[1.5px] rounded-r-sm bg-current" />
            </div>
          </div>
        </header>

        {/* Scrollable Screen Content */}
        <div className="no-scrollbar relative flex-1 overflow-y-auto">
          {children}
        </div>

        {/* Sticky Bottom Navigation */}
        {bottomNav}
      </div>
    </div>
  )
}
