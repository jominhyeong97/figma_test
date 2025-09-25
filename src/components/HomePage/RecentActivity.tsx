import React from 'react'
import { 
  MessageSquare, 
  FileText, 
  Calendar, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Clock
} from 'lucide-react'

const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'message',
      user: '박개발',
      action: '새 메시지를 보냈습니다',
      target: '#orbit-개발',
      time: '5분 전',
      icon: MessageSquare,
      color: 'text-blue-600'
    },
    {
      id: 2,
      type: 'file',
      user: '이디자인',
      action: '문서를 업데이트했습니다',
      target: 'UI 가이드라인',
      time: '15분 전',
      icon: FileText,
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'meeting',
      user: '김오빗',
      action: '회의를 예약했습니다',
      target: '스프린트 회고',
      time: '1시간 전',
      icon: Calendar,
      color: 'text-purple-600'
    },
    {
      id: 4,
      type: 'team',
      user: '최기획',
      action: '새 팀원을 초대했습니다',
      target: '프로젝트 팀',
      time: '2시간 전',
      icon: Users,
      color: 'text-orange-600'
    },
    {
      id: 5,
      type: 'complete',
      user: '김오빗',
      action: '작업을 완료했습니다',
      target: '홈페이지 레이아웃',
      time: '3시간 전',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      id: 6,
      type: 'alert',
      user: '시스템',
      action: '마감일이 다가왔습니다',
      target: '프로젝트 마일스톤',
      time: '1일 전',
      icon: AlertCircle,
      color: 'text-red-600'
    }
  ]

  const getActivityIcon = (type: string) => {
    const activity = activities.find(a => a.type === type)
    return activity?.icon || Clock
  }

  const getActivityColor = (type: string) => {
    const activity = activities.find(a => a.type === type)
    return activity?.color || 'text-gray-600'
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-800">최근 활동</h3>
        <button className="text-sm text-secondary-600 hover:text-secondary-700 font-medium">
          전체 보기
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className={`w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center ${activity.color}`}>
              <activity.icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-sm font-medium text-dark-800">{activity.user}</span>
                <span className="text-sm text-gray-600">{activity.action}</span>
              </div>
              <p className="text-sm text-secondary-600 mb-1">{activity.target}</p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <button className="w-full text-sm text-secondary-600 hover:text-secondary-700 font-medium py-2 hover:bg-gray-50 rounded-lg transition-colors">
          더 많은 활동 보기
        </button>
      </div>
    </div>
  )
}

export default RecentActivity

