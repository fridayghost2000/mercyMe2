import { Calendar, ChevronLeft, Clock, Mail, Phone } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MERCY_EVENTS, MERCY_SERVICES, MERCYME2_MEDIA, MERCYME2_ORG } from '@/data/mercyme2'

interface ProgramsScreenProps {
  onBack: () => void
}

export function ProgramsScreen({ onBack }: ProgramsScreenProps) {
  const nextEvent = MERCY_EVENTS[0]

  return (
    <div className="min-h-full bg-white px-4 pb-6 pt-2">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onBack}
          aria-label="Back to Home"
          className="h-8 w-8 rounded-full"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.75] text-[#141418]" />
        </Button>
        <h1 className="text-[18px] font-semibold tracking-tight text-[#141418]">
          Your Programs
        </h1>
      </div>

      {/* Upcoming Highlight Card */}
      <p className="mb-2 text-[13px] font-medium text-[#141418]">
        Ready for your next step?
      </p>
      <Card className="mb-5 rounded-2xl border-[#e3b9d4] bg-[#fdf3f9] py-4 shadow-none">
        <CardContent className="px-4 py-0">
          <h2 className="text-[18px] font-semibold tracking-tight text-[#141418]">
            Upcoming
          </h2>
          <p className="mt-1 text-[12.5px] font-medium text-[#2c252b]">
            {nextEvent.title} • {nextEvent.date}
          </p>
          <p className="text-[11.5px] text-[#5e4d5a]">{nextEvent.location}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${MERCYME2_ORG.founder.email}`}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#141418] hover:text-[#E14C94]"
            >
              <Mail className="h-3.5 w-3.5 stroke-[1.75]" />
              Message Kamsha Ward
            </a>
            <a
              href={MERCYME2_ORG.founder.phoneHref}
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#E14C94]"
            >
              <Phone className="h-3.5 w-3.5 stroke-[1.75]" />
              {MERCYME2_ORG.founder.phone}
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Featured Video */}
      <div className="mb-5 space-y-2">
        <h3 className="text-[14px] font-semibold text-[#141418]">
          Featured Stories &amp; Media
        </h3>
        <Card className="overflow-hidden rounded-2xl border-neutral-200 bg-neutral-50 py-0 shadow-none">
          <video
            controls
            preload="metadata"
            poster={MERCYME2_MEDIA.video.poster}
            className="aspect-video w-full bg-black object-cover"
          >
            <source src={MERCYME2_MEDIA.video.src} type="video/mp4" />
          </video>
        </Card>
      </div>

      {/* Core Services Header + Direct Call Button */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-semibold text-[#141418]">
          Core Services ({MERCY_SERVICES.length})
        </h3>
        <a
          href={MERCYME2_ORG.founder.phoneHref}
          className={buttonVariants({
            size: 'sm',
            className:
              'h-7 rounded-full bg-[#E14C94] px-3 text-[11px] font-semibold text-white hover:bg-[#cf3c83]',
          })}
        >
          <Phone className="mr-1 h-3 w-3 stroke-[1.75]" />
          Contact Us
        </a>
      </div>

      {/* Core Services Accordion List */}
      <Accordion className="space-y-3">
        {MERCY_SERVICES.map((service) => (
          <AccordionItem
            key={service.id}
            value={service.id}
            className="rounded-2xl border border-[#e3b9d4] bg-[#fdf3f9] px-3.5 py-3"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-11 w-11 shrink-0 border border-white">
                <AvatarImage
                  src={service.image}
                  alt={service.title}
                  className="object-cover"
                />
                <AvatarFallback className="bg-[#f4d7ea] text-xs font-semibold text-[#5e4d5a]">
                  {service.title.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-[14px] font-semibold text-[#141418]">
                  {service.title}
                </h4>
                <p className="truncate text-[11.5px] text-[#5e4d5a]">
                  {service.subtitle}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5e4d5a]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 stroke-[1.75]" />
                {service.schedule}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 stroke-[1.75]" />
                {service.hours}
              </span>
            </div>

            <AccordionTrigger className="mt-2 justify-start gap-1.5 py-0 text-[11.5px] font-semibold text-[#141418] hover:text-[#E14C94] hover:no-underline">
              View Details
            </AccordionTrigger>

            <AccordionContent className="mt-2.5 border-t border-[#edd2e4] pb-0 pt-2">
              <ul className="space-y-1 text-[11.5px] text-[#2c252b]">
                {service.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
