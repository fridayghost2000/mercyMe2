import { useState } from 'react'
import {
  ChevronLeft,
  Gem,
  Headphones,
  HeartHandshake,
  Phone,
  Settings,
  Share2,
  UserCheck,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { MERCYME2_ORG } from '@/data/mercyme2'

interface ProfileScreenProps {
  onBack: () => void
  onOpenPlans: () => void
  onOpenPrograms: () => void
}

export function ProfileScreen({
  onBack,
  onOpenPlans,
  onOpenPrograms,
}: ProfileScreenProps) {
  const [infoPanel, setInfoPanel] = useState<'mission' | 'contact' | null>(null)
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: MERCYME2_ORG.fullName,
          text: MERCYME2_ORG.tagline,
          url: MERCYME2_ORG.websiteUrl,
        })
      } else {
        await navigator.clipboard.writeText(MERCYME2_ORG.websiteUrl)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // User cancelled share sheet
    }
  }

  return (
    <div className="min-h-full bg-white pb-6">
      {/* Header */}
      <div className="px-4 pb-5 pt-2">
        <div className="mb-3 flex items-center gap-2">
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
            Profile
          </h1>
        </div>

        {/* Centered Avatar + Name + Donate CTA */}
        <div className="flex flex-col items-center text-center">
          <Avatar className="h-20 w-20 border-2 border-[#f2d7e5] bg-[#fdf3f9]">
            <AvatarImage
              src={MERCYME2_ORG.founder.avatar}
              alt={MERCYME2_ORG.founder.name}
              className="object-cover"
            />
            <AvatarFallback className="bg-[#fdf3f9] text-sm font-semibold text-[#5e4d5a]">
              KW
            </AvatarFallback>
          </Avatar>
          <h2 className="mt-2.5 text-[18px] font-semibold text-[#141418]">
            {MERCYME2_ORG.founder.name}
          </h2>
          <p className="text-[11.5px] font-medium text-neutral-500">
            {MERCYME2_ORG.founder.role}
          </p>

          <a
            href={MERCYME2_ORG.donateUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({
              className:
                'mt-4 h-10 w-full rounded-xl bg-[#E14C94] text-[13.5px] font-semibold text-white hover:bg-[#cf3c83]',
            })}
          >
            Donate Today
          </a>
        </div>
      </div>

      {/* Expandable Mission or Contact Info */}
      {infoPanel === 'mission' && (
        <Card className="mx-4 mb-3 rounded-2xl border-[#e3b9d4] bg-[#fdf3f9] py-3 shadow-none">
          <CardContent className="px-3.5 py-0 text-[12px] text-[#2c252b]">
            <p className="font-semibold text-[#141418]">Our Mission</p>
            <p className="mt-1 leading-relaxed">{MERCYME2_ORG.mission}</p>
            <p className="mt-2 font-semibold text-[#141418]">Our Vision</p>
            <p className="mt-1 leading-relaxed">{MERCYME2_ORG.vision}</p>
          </CardContent>
        </Card>
      )}

      {infoPanel === 'contact' && (
        <Card className="mx-4 mb-3 rounded-2xl border-[#bfece0] bg-[#e8fbf6] py-3 shadow-none">
          <CardContent className="px-3.5 py-0 text-[12px] text-[#1f2f2b]">
            <p className="font-semibold text-[#141418]">
              Direct Support &amp; Contact
            </p>
            <p className="mt-1">
              Phone:{' '}
              <a
                href={MERCYME2_ORG.founder.phoneHref}
                className="font-semibold text-[#E14C94]"
              >
                {MERCYME2_ORG.founder.phone}
              </a>
            </p>
            <p className="mt-0.5">
              Email:{' '}
              <a
                href={`mailto:${MERCYME2_ORG.founder.email}`}
                className="font-semibold text-[#E14C94]"
              >
                {MERCYME2_ORG.founder.email}
              </a>
            </p>
            <p className="mt-1 text-[11px] text-neutral-600">
              Arlington &amp; Dallas, TX
            </p>
          </CardContent>
        </Card>
      )}

      {/* Menu List */}
      <div className="px-4">
        <Button
          type="button"
          variant="ghost"
          onClick={onOpenPlans}
          className="h-12 w-full justify-start gap-3.5 px-2 text-[14px] font-medium text-[#141418] hover:text-[#E14C94]"
        >
          <Gem className="h-5 w-5 stroke-[1.75]" />
          Sponsor Plans
        </Button>
        <Separator />

        <Button
          type="button"
          variant="ghost"
          onClick={() =>
            setInfoPanel((prev) => (prev === 'mission' ? null : 'mission'))
          }
          className="h-12 w-full justify-start gap-3.5 px-2 text-[14px] font-medium text-[#141418] hover:text-[#E14C94]"
        >
          <Settings className="h-5 w-5 stroke-[1.75]" />
          Mission &amp; Values
        </Button>
        <Separator />

        <Button
          type="button"
          variant="ghost"
          onClick={onOpenPrograms}
          className="h-12 w-full justify-start gap-3.5 px-2 text-[14px] font-medium text-[#141418] hover:text-[#E14C94]"
        >
          <UserCheck className="h-5 w-5 stroke-[1.75]" />
          Services &amp; Peer Support
        </Button>
        <Separator />

        <a
          href={MERCYME2_ORG.getInvolvedUrl}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({
            variant: 'ghost',
            className:
              'h-12 w-full justify-start gap-3.5 px-2 text-[14px] font-medium text-[#141418] hover:text-[#E14C94]',
          })}
        >
          <HeartHandshake className="h-5 w-5 stroke-[1.75]" />
          Volunteer &amp; Partner
        </a>
        <Separator />

        <Button
          type="button"
          variant="ghost"
          onClick={() =>
            setInfoPanel((prev) => (prev === 'contact' ? null : 'contact'))
          }
          className="h-12 w-full justify-start gap-3.5 px-2 text-[14px] font-medium text-[#141418] hover:text-[#E14C94]"
        >
          <Headphones className="h-5 w-5 stroke-[1.75]" />
          Support &amp; Contact
          <Phone className="ml-auto h-3.5 w-3.5 stroke-[1.75] text-neutral-400" />
        </Button>
        <Separator />

        <Button
          type="button"
          variant="ghost"
          onClick={handleShare}
          className="h-12 w-full justify-start gap-3.5 px-2 text-[14px] font-medium text-[#141418] hover:text-[#E14C94]"
        >
          <Share2 className="h-5 w-5 stroke-[1.75]" />
          {copied ? 'Link Copied' : 'Share MercyMe2'}
        </Button>
      </div>
    </div>
  )
}
