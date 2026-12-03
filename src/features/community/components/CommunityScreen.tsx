import { Calendar, Flame, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MERCY_EVENTS, MERCYME2_MEDIA, MERCYME2_ORG } from '@/data/mercyme2'

export function CommunityScreen() {
  return (
    <div className="min-h-full bg-white px-4 pb-6 pt-3">
      <div className="mb-4">
        <h1 className="text-[19px] font-semibold tracking-tight text-[#141418]">
          Our Community
        </h1>
        <p className="text-[12px] text-neutral-500">
          Arlington &amp; Dallas, TX
        </p>
      </div>

      {/* Candles 4 A Cause */}
      <Card className="calm-checklist-card mb-5 rounded-2xl border-[#f2dcc0] py-3.5 shadow-none">
        <CardContent className="px-4 py-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141418]">
              <Flame className="h-4 w-4 stroke-[1.75] text-[#E14C94]" />
              Candles 4 A Cause
            </span>
            <a
              href={MERCYME2_ORG.candleOrderUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                size: 'sm',
                className:
                  'h-7 rounded-full bg-[#E14C94] px-3 text-[11px] font-semibold text-white hover:bg-[#cf3c83]',
              })}
            >
              Order
            </a>
          </div>
          <p className="mt-1 text-[11.5px] leading-relaxed text-[#4b3e34]">
            Build-your-own candle fundraiser supporting sober living housing
          </p>
        </CardContent>
      </Card>

      {/* Outreach & Events */}
      <h2 className="mb-2.5 text-[13.5px] font-semibold text-[#141418]">
        Outreach &amp; Events
      </h2>
      <div className="mb-5 space-y-2.5">
        {MERCY_EVENTS.map((event) => (
          <Card
            key={event.id}
            className="rounded-2xl border-[#e3ebf7] bg-[#f9fbff] py-3 shadow-none"
          >
            <CardContent className="px-3.5 py-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[13.5px] font-semibold text-[#141418]">
                  {event.title}
                </h3>
                <Badge
                  variant="outline"
                  className="shrink-0 rounded-full border-[#dce4f5] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#3D3FB5]"
                >
                  {event.id === 'food-dist' ? 'Free' : '$25'}
                </Badge>
              </div>
              <div className="mt-1.5 space-y-0.5 text-[11px] text-neutral-600">
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3 w-3 shrink-0 stroke-[1.75] text-[#E14C94]" />
                  {event.date}
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 shrink-0 stroke-[1.75] text-[#3D3FB5]" />
                  {event.location}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Community Moments Photo Grid */}
      <h2 className="mb-2.5 text-[13.5px] font-semibold text-[#141418]">
        Community Moments
      </h2>
      <div className="grid grid-cols-2 gap-2.5">
        {MERCYME2_MEDIA.gallery.map((photo) => (
          <div
            key={photo.id}
            className="overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50"
          >
            <img
              src={photo.url}
              alt={photo.title}
              loading="lazy"
              className="h-28 w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
