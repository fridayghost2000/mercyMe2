import { useState } from 'react'
import { AlertTriangle, ArrowUpRight, Bell, Check, ChevronRight } from 'lucide-react'
import type { NavTab } from '@/components/layout/BottomNav'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'

interface HomeScreenProps {
  onNavigate: (tab: NavTab) => void
  onOpenPlans: () => void
}

const MOODS = [
  { emoji: '😠', label: 'Overwhelmed', message: 'Take a breath — support is one tap away' },
  { emoji: '😢', label: 'Low', message: 'You are not alone — reach out to a Peer Specialist' },
  { emoji: '😐', label: 'Steady', message: 'One step at a time builds lasting stability' },
  { emoji: '😊', label: 'Hopeful', message: 'Glad you are feeling grounded today' },
  { emoji: '😍', label: 'Inspired', message: 'Keep shining and lifting up the community' },
]

const CHECKLIST_ITEMS = [
  { id: 'water', label: 'Drink water & take a 10-min walk' },
  { id: 'goals', label: 'Reflect on your recovery goals' },
  { id: 'food', label: 'Check Dallas Food Distribution dates' },
]

export function HomeScreen({ onNavigate, onOpenPlans }: HomeScreenProps) {
  const [selectedMood, setSelectedMood] = useState(3)
  const [checkedIds, setCheckedIds] = useState<string[]>([])
  const [reminderSet, setReminderSet] = useState(false)

  const allDone = checkedIds.length === CHECKLIST_ITEMS.length

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleAll = () => {
    setCheckedIds(allDone ? [] : CHECKLIST_ITEMS.map((item) => item.id))
  }

  return (
    <div className="calm-home-gradient min-h-full px-4 pb-6 pt-3">
      {/* Greeting Header */}
      <div className="mb-5">
        <h1 className="text-[22px] font-medium tracking-tight text-[#141418]">
          Welcome back, <span className="font-semibold">Friend</span>
        </h1>
        <p className="mt-0.5 text-[13px] text-[#453543]">
          Hope you are having a peaceful day
        </p>
      </div>

      {/* Mood Check-in Slider Pill */}
      <section className="mb-5">
        <p className="mb-2 text-[13px] font-medium text-[#1b1520]">
          How are you feeling today?
        </p>
        <div className="calm-mood-pill flex items-center justify-between rounded-full px-3 py-1.5">
          {MOODS.map((mood, idx) => {
            const active = selectedMood === idx
            return (
              <button
                key={mood.label}
                type="button"
                onClick={() => setSelectedMood(idx)}
                aria-label={mood.label}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xl transition-colors ${
                  active
                    ? 'bg-white/90 ring-2 ring-white'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                {mood.emoji}
              </button>
            )
          })}
        </div>
        <p className="mt-1.5 px-1 text-[11.5px] font-medium text-[#5a3b55]">
          {MOODS[selectedMood].label}: {MOODS[selectedMood].message}
        </p>
      </section>

      {/* Mini-Checklist Card */}
      <Card className="calm-checklist-card relative mb-4 overflow-hidden rounded-2xl border-[#f2dcc0] py-4 shadow-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="pointer-events-none absolute right-4 top-5 h-12 w-12 opacity-85"
          fill="#F9CA3D"
        >
          <path d="M32 54C32 54 8 39 8 22C8 14 14 8 22 8C27 8 31 11 32 14C33 11 37 8 42 8C50 8 56 14 56 22C56 39 32 54 32 54Z" />
        </svg>

        <CardHeader className="px-4 pb-2 pt-0">
          <CardTitle className="text-[18px] font-semibold tracking-tight text-[#141418]">
            Mini-Checklist
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 px-4 pb-0">
          <div className="space-y-2">
            {CHECKLIST_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id)
              return (
                <label
                  key={item.id}
                  className="flex cursor-pointer items-center gap-2.5 text-[12.5px] font-medium text-[#2b252c]"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleItem(item.id)}
                    className="border-[#d4b08c] data-[state=checked]:border-[#E14C94] data-[state=checked]:bg-[#E14C94]"
                  />
                  <span className={checked ? 'opacity-75' : ''}>
                    {item.label}
                  </span>
                </label>
              )
            })}
          </div>

          <div className="flex items-center gap-2.5 pt-1.5">
            <Button
              type="button"
              size="sm"
              onClick={toggleAll}
              className="h-8 rounded-lg bg-[#E14C94] px-3.5 text-xs font-semibold text-white hover:bg-[#cf3c83]"
            >
              <Check className="mr-1 h-3.5 w-3.5 stroke-[1.75]" />
              {allDone ? 'Completed' : 'Done'}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setReminderSet(true)}
              className="h-8 rounded-lg bg-[#F4937A] px-3.5 text-xs font-semibold text-white hover:bg-[#eb8166]"
            >
              <Bell className="mr-1 h-3.5 w-3.5 stroke-[1.75]" />
              {reminderSet ? 'Reminder Set' : 'Remind me'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Our Community Card */}
      <Card className="mb-4 rounded-2xl border-[#d6e1f4] bg-white py-4 shadow-none">
        <CardHeader className="px-4 pb-1.5 pt-0">
          <CardTitle className="text-[17px] font-semibold tracking-tight text-[#141418]">
            Our community
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-0">
          <p className="text-[12.5px] leading-relaxed text-[#3a3f4a]">
            MercyMe2 blends faith-based peer support, sober housing, and
            practical life tools
          </p>
          <Button
            type="button"
            variant="link"
            onClick={() => onNavigate('community')}
            className="mt-2 h-auto p-0 text-[12.5px] font-semibold text-[#141418] hover:text-[#E14C94]"
          >
            <ArrowUpRight className="mr-1 h-3.5 w-3.5 stroke-[1.75]" />
            Go To Community
          </Button>
        </CardContent>
      </Card>

      {/* Candles 4 A Cause Alert Card */}
      <Card className="rounded-2xl border-[#f3c5cb] bg-[#fff5f6] py-4 shadow-none">
        <CardHeader className="px-4 pb-1.5 pt-0">
          <CardTitle className="flex items-center gap-2 text-[17px] font-semibold tracking-tight text-[#141418]">
            <AlertTriangle className="h-5 w-5 shrink-0 fill-[#E11D2A] text-white" />
            Candles 4 A Cause
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-0">
          <p className="text-[12px] leading-relaxed text-[#4b383c]">
            Support sober living scholarships, meals &amp; equine therapy for
            individuals in recovery
          </p>
          <div className="mt-3 flex justify-end">
            <Button
              type="button"
              size="sm"
              onClick={onOpenPlans}
              className="h-8 rounded-full bg-[#E14C94] px-3.5 text-[11.5px] font-semibold text-white hover:bg-[#cf3c83]"
            >
              <ChevronRight className="mr-1 h-3.5 w-3.5 rounded-full bg-white/20 p-0.5" />
              View Plans
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
