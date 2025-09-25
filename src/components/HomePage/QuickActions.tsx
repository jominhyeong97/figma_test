import React from 'react'
import { 
  Plus, 
  Calendar, 
  FileText, 
  Users, 
  MessageSquare, 
  BarChart3,
  Clock,
  Target
} from 'lucide-react'

const QuickActions: React.FC = () => {
  const actions = [
    {
      icon: Plus,
      label: '새 프로젝트',
      description: '새로운 프로젝트를 시작하세요',
      color: 'bg-blue-100 text-blue-600',
      href: '#'
    },
    {
      icon: Calendar,
      label: '일정 추가',
      description: '회의나 이벤트를 등록하세요',
      color: 'bg-green-100 text-green-600',
      href: '#'
    },
    {
      icon: FileText,
      label: '문서 작성',
      description: '새로운 문서를 만들어보세요',
      color: 'bg-purple-100 text-purple-600',
      href: '#'
    },
    {
      icon: Users,
      label: '팀 초대',
      description: '새로운 멤버를 초대하세요',
      color: 'bg-orange-100 text-orange-600',
      href: '#'
    },
    {
      icon: MessageSquare,
      label: '채팅방 생성',
      description: '팀과 소통할 채팅방을 만드세요',
      color: 'bg-pink-100 text-pink-600',
      href: '#'
    },
    {
      icon: BarChart3,
      label: '리포트 생성',
      description: '프로젝트 현황을 분석하세요',
      color: 'bg-indigo-100 text-indigo-600',
      href: '#'
    }
  ]

  const recentActions = [
    { icon: Clock, label: '오늘 회의 준비', time: '2시간 전' },
    { icon: Target, label: '마일스톤 설정', time: '1일 전' },
    { icon: Users, label: '팀원 초대', time: '2일 전' }
  ]

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-dark-800 mb-6">빠른 작업</h3>
      
      <div className="grid grid-cols-2 gap-3 mb-6">
        {actions.map((action, index) => (
          <button
            key={index}
            className="p-3 rounded-lg border border-gray-200 hover:border-secondary-300 hover:shadow-md transition-all text-left group"
          >
            <div className={`w-8 h-8 rounded-lg ${action.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
              <action.icon size={16} />
            </div>
            <p className="text-sm font-medium text-dark-800 mb-1">{action.label}</p>
            <p className="text-xs text-gray-500">{action.description}</p>
          </button>
        ))}
      </div>

      <div className="border-t border-gray-100 pt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">최근 작업</h4>
        <div className="space-y-2">
          {recentActions.map((action, index) => (
            <div key={index} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center">
                <action.icon size={12} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-dark-800">{action.label}</p>
                <p className="text-xs text-gray-500">{action.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuickActions

