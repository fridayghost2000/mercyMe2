import { useEffect } from 'react'
import { MERCYME2_ORG } from '@/data/mercyme2'

interface SplashScreenProps {
  onFinish: () => void
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 1800)
    return () => window.clearTimeout(timer)
  }, [onFinish])

  return (
    <button
      type="button"
      onClick={onFinish}
      className="calm-splash-gradient flex h-full w-full flex-col items-center justify-center px-8 text-center focus:outline-none"
    >
      {/* CalmConnect-inspired Lotus + Caring Hand Mark */}
      <div className="mb-5 flex h-28 w-28 items-center justify-center">
        <svg
          viewBox="0 0 120 120"
          className="h-28 w-28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M60 18C52 30 50 44 60 56C70 44 68 30 60 18Z"
            fill="#6A1B7A"
          />
          <path
            d="M36 28C35 42 42 53 56 58C52 44 46 34 36 28Z"
            fill="#6A1B7A"
            opacity="0.88"
          />
          <path
            d="M84 28C85 42 78 53 64 58C68 44 74 34 84 28Z"
            fill="#6A1B7A"
            opacity="0.88"
          />
          <path
            d="M20 74C20 70 24 67 28 67H48C53 67 57 70 61 73L79 65C84 63 89 65 91 69C93 73 90 78 85 80L56 93C50 96 43 96 36 93L22 86C20 84 20 78 20 74Z"
            fill="#561266"
          />
        </svg>
      </div>

      <h1
        className="text-[36px] font-semibold leading-tight tracking-tight text-[#1a0d22]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {MERCYME2_ORG.name}
      </h1>
      <p
        className="mt-1 text-[18px] font-medium text-white/95"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Transitional Services
      </p>
      <p className="mt-4 max-w-[240px] text-[12px] font-medium text-[#2a1235]/80">
        {MERCYME2_ORG.tagline}
      </p>
      <span className="mt-10 text-[11px] font-medium text-white/85">
        Tap anywhere to continue
      </span>
    </button>
  )
}
