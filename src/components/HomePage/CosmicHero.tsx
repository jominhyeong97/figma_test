import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Zap, Rocket, Star, Bell } from 'lucide-react'

const CosmicHero: React.FC = () => {
  const navigate = useNavigate()
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? '좋은 아침입니다' : currentHour < 18 ? '좋은 오후입니다' : '좋은 저녁입니다'

  return (
    <div className="relative px-6 py-16">
      {/* 중앙 궤도 시스템 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-20">
        <div className="orbit-ring w-full h-full"></div>
        <div className="orbit-ring w-3/4 h-3/4 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="orbit-ring w-1/2 h-1/2 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative z-10 text-center">
        {/* 메인 타이틀 */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center pulse-glow">
                <Rocket className="text-white" size={32} />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center">
                <Sparkles className="text-dark-800" size={12} />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-secondary-300 to-primary-200 bg-clip-text text-transparent">
              Orbit
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-300 mb-2">
            {greeting}, 우주 탐험가님! 🚀
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            무한한 협업의 우주에서 새로운 가능성을 발견하세요. 
            <span className="text-secondary-300 font-semibold"> Orbit</span>과 함께 
            <span className="text-primary-200 font-semibold"> 미래로</span> 여행을 시작하세요.
          </p>
        </div>

        {/* 통계 카드들 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="card card-hover group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl group-hover:scale-110 transition-transform">
                <Star className="text-white" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-sm text-gray-300">완료된 미션</p>
              </div>
            </div>
          </div>

          <div className="card card-hover group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl group-hover:scale-110 transition-transform">
                <Zap className="text-white" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">5</p>
                <p className="text-sm text-gray-300">진행 중인 프로젝트</p>
              </div>
            </div>
          </div>

          <div className="card card-hover group">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl group-hover:scale-110 transition-transform">
                <Rocket className="text-white" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3</p>
                <p className="text-sm text-gray-300">오늘의 일정</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA 버튼들 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button className="btn-primary shimmer">
            <Rocket className="inline-block mr-2" size={20} />
            새로운 미션 시작
          </button>
          <button 
            className="btn-secondary"
            onClick={() => window.location.href = '/vue-schedule'}
          >
            <Star className="inline-block mr-2" size={20} />
            Vue 일정 관리 체험하기
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/notifications')}
          >
            <Bell className="inline-block mr-2" size={20} />
            알림 확인하기
          </button>
        </div>
      </div>
    </div>
  )
}

export default CosmicHero
