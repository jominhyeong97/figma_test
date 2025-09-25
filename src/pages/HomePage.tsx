import React from 'react'
import { useNavigate } from 'react-router-dom'
import CosmicHero from '../components/HomePage/CosmicHero'
import StellarDashboard from '../components/HomePage/StellarDashboard'
import GalaxyStats from '../components/HomePage/GalaxyStats'
import NebulaProjects from '../components/HomePage/NebulaProjects'
import ConstellationActivity from '../components/HomePage/ConstellationActivity'

const HomePage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen">
      {/* 템플릿 갤러리로 돌아가기 버튼 */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/home')}
          className="bg-white/10 backdrop-blur-lg text-white px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          템플릿 갤러리로
        </button>
      </div>

      {/* 템플릿 정보 */}
      <div className="fixed top-6 right-6 z-50">
        <div className="bg-white/10 backdrop-blur-lg text-white px-6 py-3 rounded-full border border-white/20">
          <span className="font-semibold">우주 테마 대시보드</span>
        </div>
      </div>

      <div className="relative z-10">
        <CosmicHero />
        
        <div className="px-6 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <StellarDashboard />
              <NebulaProjects />
            </div>
            
            <div className="space-y-6">
              <GalaxyStats />
              <ConstellationActivity />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
