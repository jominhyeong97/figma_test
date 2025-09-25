import React from 'react'
import { Calendar, Clock, TrendingUp } from 'lucide-react'

const WelcomeSection: React.FC = () => {
  const currentHour = new Date().getHours()
  const greeting = currentHour < 12 ? '좋은 아침입니다' : currentHour < 18 ? '좋은 오후입니다' : '좋은 저녁입니다'

  const stats = [
    { icon: Calendar, label: '오늘 일정', value: '3개', color: 'text-blue-600' },
    { icon: Clock, label: '진행 중인 작업', value: '5개', color: 'text-orange-600' },
    { icon: TrendingUp, label: '완료된 프로젝트', value: '12개', color: 'text-green-600' },
  ]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-dark-800 mb-2">
            {greeting}, 김오빗님! 👋
          </h2>
          <p className="text-gray-600">
            오늘도 생산적인 하루 되세요. 현재 3개의 일정이 예정되어 있습니다.
          </p>
        </div>
        <div className="hidden md:block">
          <div className="w-16 h-16 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-2xl">O</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
            <div className={`p-2 rounded-lg bg-white ${stat.color}`}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-lg font-semibold text-dark-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WelcomeSection

