import React from 'react'
import { Calendar, Clock, MapPin, Users } from 'lucide-react'

const TodaySchedule: React.FC = () => {
  const today = new Date()
  const todayString = today.toLocaleDateString('ko-KR', { 
    month: 'long', 
    day: 'numeric', 
    weekday: 'long' 
  })

  const scheduleItems = [
    {
      id: 1,
      title: '팀 스프린트 회의',
      time: '09:00 - 10:00',
      location: '회의실 A',
      attendees: ['김오빗', '박개발', '이디자인'],
      type: 'meeting',
      priority: 'high'
    },
    {
      id: 2,
      title: '프로젝트 마일스톤 검토',
      time: '14:00 - 15:30',
      location: '온라인',
      attendees: ['김오빗', '최기획'],
      type: 'review',
      priority: 'medium'
    },
    {
      id: 3,
      title: '클라이언트 미팅',
      time: '16:00 - 17:00',
      location: '회의실 B',
      attendees: ['김오빗', '정영업'],
      type: 'client',
      priority: 'high'
    }
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50'
      case 'medium': return 'border-l-yellow-500 bg-yellow-50'
      case 'low': return 'border-l-green-500 bg-green-50'
      default: return 'border-l-gray-500 bg-gray-50'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'meeting': return <Users className="text-blue-600" size={16} />
      case 'review': return <Calendar className="text-purple-600" size={16} />
      case 'client': return <Users className="text-green-600" size={16} />
      default: return <Clock className="text-gray-600" size={16} />
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Calendar className="text-blue-600" size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-dark-800">오늘의 일정</h3>
            <p className="text-sm text-gray-600">{todayString}</p>
          </div>
        </div>
        <button className="text-sm text-secondary-600 hover:text-secondary-700 font-medium">
          전체 보기
        </button>
      </div>

      <div className="space-y-3">
        {scheduleItems.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-lg border-l-4 ${getPriorityColor(item.priority)} transition-all hover:shadow-md`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  {getTypeIcon(item.type)}
                  <h4 className="font-medium text-dark-800">{item.title}</h4>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{item.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <Users size={14} className="text-gray-400" />
                  <div className="flex -space-x-1">
                    {item.attendees.slice(0, 3).map((attendee, index) => (
                      <div
                        key={index}
                        className="w-6 h-6 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-dark-800"
                      >
                        {attendee.charAt(0)}
                      </div>
                    ))}
                    {item.attendees.length > 3 && (
                      <div className="w-6 h-6 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-xs text-gray-600">
                        +{item.attendees.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TodaySchedule

