import React from 'react'
import { Calendar, Clock, MapPin, Users, Zap, Target } from 'lucide-react'

const StellarDashboard: React.FC = () => {
  const today = new Date()
  const todayString = today.toLocaleDateString('ko-KR', { 
    month: 'long', 
    day: 'numeric', 
    weekday: 'long' 
  })

  const scheduleItems = [
    {
      id: 1,
      title: '우주 정거장 회의',
      time: '09:00 - 10:00',
      location: '화성 기지',
      attendees: ['김오빗', '박개발', '이디자인'],
      type: 'meeting',
      priority: 'high',
      status: 'upcoming'
    },
    {
      id: 2,
      title: '은하계 프로젝트 검토',
      time: '14:00 - 15:30',
      location: '온라인',
      attendees: ['김오빗', '최기획'],
      type: 'review',
      priority: 'medium',
      status: 'in-progress'
    },
    {
      id: 3,
      title: '외계인 클라이언트 미팅',
      time: '16:00 - 17:00',
      location: '달 기지',
      attendees: ['김오빗', '정영업'],
      type: 'client',
      priority: 'high',
      status: 'upcoming'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'border-l-blue-400 bg-blue-500/10'
      case 'in-progress': return 'border-l-yellow-400 bg-yellow-500/10'
      case 'completed': return 'border-l-green-400 bg-green-500/10'
      default: return 'border-l-gray-400 bg-gray-500/10'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'meeting': return <Users className="text-blue-400" size={16} />
      case 'review': return <Target className="text-purple-400" size={16} />
      case 'client': return <Users className="text-green-400" size={16} />
      default: return <Clock className="text-gray-400" size={16} />
    }
  }

  return (
    <div className="card card-hover">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl border border-blue-400/30">
            <Calendar className="text-blue-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">우주 일정</h3>
            <p className="text-sm text-gray-300">{todayString}</p>
          </div>
        </div>
        <button className="text-sm text-secondary-300 hover:text-secondary-200 font-medium transition-colors">
          전체 보기 →
        </button>
      </div>

      <div className="space-y-4">
        {scheduleItems.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-xl border-l-4 ${getStatusColor(item.status)} bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  {getTypeIcon(item.type)}
                  <h4 className="font-semibold text-white group-hover:text-secondary-300 transition-colors">
                    {item.title}
                  </h4>
                  <div className="px-2 py-1 bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 rounded-full border border-secondary-400/30">
                    <span className="text-xs text-secondary-300 font-medium">
                      {item.priority === 'high' ? '긴급' : item.priority === 'medium' ? '보통' : '낮음'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-300 mb-3">
                  <div className="flex items-center space-x-2">
                    <Clock size={14} />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Users size={14} className="text-gray-400" />
                  <div className="flex -space-x-2">
                    {item.attendees.slice(0, 3).map((attendee, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full border-2 border-dark-800 flex items-center justify-center text-xs font-bold text-white shadow-lg"
                      >
                        {attendee.charAt(0)}
                      </div>
                    ))}
                    {item.attendees.length > 3 && (
                      <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full border-2 border-dark-800 flex items-center justify-center text-xs text-white shadow-lg">
                        +{item.attendees.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gradient-to-r from-secondary-400 to-secondary-500 rounded-full pulse-glow"></div>
                <span className="text-xs text-gray-400">활성</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 추가 액션 버튼 */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <button className="w-full py-3 bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 border border-secondary-400/30 rounded-xl text-secondary-300 font-medium hover:from-secondary-500/30 hover:to-secondary-600/30 transition-all duration-300">
          <Calendar className="inline-block mr-2" size={16} />
          새로운 일정 추가
        </button>
      </div>
    </div>
  )
}

export default StellarDashboard

