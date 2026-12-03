import { useState } from 'react'
import { BottomNav, type NavTab } from '@/components/layout/BottomNav'
import { MobileFrame } from '@/components/layout/MobileFrame'
import { CommunityScreen } from '@/features/community'
import { DonatePlansScreen } from '@/features/donate'
import { HomeScreen } from '@/features/home'
import { ProfileScreen } from '@/features/profile'
import { ProgramsScreen } from '@/features/programs'
import { SplashScreen } from '@/features/splash'

export function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [activeTab, setActiveTab] = useState<NavTab>('home')
  const [showPlans, setShowPlans] = useState(false)

  const handleTabChange = (tab: NavTab) => {
    setShowPlans(false)
    setActiveTab(tab)
  }

  const statusBarBg = showSplash
    ? 'bg-[#f69ec6]'
    : activeTab === 'home' && !showPlans
      ? 'bg-[#ebb6d6]'
      : 'bg-white'

  return (
    <MobileFrame
      statusBarBgClass={statusBarBg}
      bottomNav={
        showSplash ? undefined : (
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        )
      }
    >
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : showPlans ? (
        <DonatePlansScreen onBack={() => setShowPlans(false)} />
      ) : activeTab === 'home' ? (
        <HomeScreen
          onNavigate={handleTabChange}
          onOpenPlans={() => setShowPlans(true)}
        />
      ) : activeTab === 'programs' ? (
        <ProgramsScreen onBack={() => handleTabChange('home')} />
      ) : activeTab === 'community' ? (
        <CommunityScreen />
      ) : (
        <ProfileScreen
          onBack={() => handleTabChange('home')}
          onOpenPlans={() => setShowPlans(true)}
          onOpenPrograms={() => handleTabChange('programs')}
        />
      )}
    </MobileFrame>
  )
}

export default App
