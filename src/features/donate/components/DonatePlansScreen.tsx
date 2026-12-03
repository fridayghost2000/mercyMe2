import { ChevronLeft, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SPONSOR_PLANS } from '@/data/mercyme2'

interface DonatePlansScreenProps {
  onBack: () => void
}

const PLAN_STYLES = {
  gray: 'border-[#d4d4d8] bg-[#efefef] text-[#141418]',
  mint: 'border-[#bceae0] bg-[#e3f9f4] text-[#141418]',
  blue: 'border-[#1d63ed] bg-[#1d63ed] text-white',
}

export function DonatePlansScreen({ onBack }: DonatePlansScreenProps) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-white px-4 pb-3 pt-2">
      {/* Header */}
      <div className="mb-3 flex shrink-0 items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onBack}
          aria-label="Back"
          className="h-8 w-8 rounded-full"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.75] text-[#141418]" />
        </Button>
        <h1 className="text-[18px] font-semibold tracking-tight text-[#141418]">
          Plans For You
        </h1>
      </div>

      <div className="flex flex-col gap-3">
        {SPONSOR_PLANS.map((plan) => (
          <a
            key={plan.id}
            href={plan.ctaUrl}
            target="_blank"
            rel="noreferrer"
            className="block w-full transition-opacity hover:opacity-95"
          >
            <Card
              className={`rounded-2xl py-4 shadow-none ${PLAN_STYLES[plan.variant]}`}
            >
              <CardContent className="px-4 py-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-[17px] font-semibold leading-snug tracking-tight">
                      {plan.name}
                    </h2>
                    <p
                      className={`mt-0.5 text-[12px] font-medium ${
                        plan.variant === 'blue'
                          ? 'text-white/90'
                          : 'text-neutral-600'
                      }`}
                    >
                      {plan.price}
                    </p>
                  </div>
                  <ExternalLink
                    className={`h-4 w-4 shrink-0 stroke-[1.75] ${
                      plan.variant === 'blue'
                        ? 'text-white/80'
                        : 'text-neutral-500'
                    }`}
                  />
                </div>

                <ul
                  className={`mt-2 space-y-0.5 text-[11.5px] leading-snug ${
                    plan.variant === 'blue'
                      ? 'text-white/95'
                      : 'text-neutral-700'
                  }`}
                >
                  {plan.perks.map((perk) => (
                    <li key={perk}>• {perk}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}
