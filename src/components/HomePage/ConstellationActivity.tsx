import React from 'react'
import { 
  MessageSquare, 
  FileText, 
  Calendar, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Clock,
  Rocket,
  Star,
  Zap
} from 'lucide-react'

const ConstellationActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'message',
      user: '박개발',
      action: '새 메시지를 보냈습니다',
      target: '#orbit-개발',
      time: '5분 전',
      icon: MessageSquare,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-400/30'
    },
    {
      id: 2,
      type: 'file',
      user: '이디자인',
      action: '문서를 업데이트했습니다',
      target: 'UI 가이드라인',
      time: '15분 전',
      icon: FileText,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-400/30'
    },
    {
      id: 3,
      type: 'meeting',
      user: '김오빗',
      action: '회의를 예약했습니다',
      target: '스프린트 회고',
      time: '1시간 전',
      icon: Calendar,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-400/30'
    },
    {
      id: 4,
      type: 'team',
      user: '최기획',
      action: '새 팀원을 초대했습니다',
      target: '프로젝트 팀',
      time: '2시간 전',
      icon: Users,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-400/30'
    },
    {
      id: 5,
      type: 'complete',
      user: '김오빗',
      action: '작업을 완료했습니다',
      target: '홈페이지 레이아웃',
      time: '3시간 전',
      icon: CheckCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-400/30'
    },
    {
      id: 6,
      type: 'alert',
      user: '시스템',
      action: '마감일이 다가왔습니다',
      target: '프로젝트 마일스톤',
      time: '1일 전',
      icon: AlertCircle,
      color: 'text-red-400',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-400/30'
    }
  ]

  return (
    <div className="card card-hover">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl border border-orange-400/30">
            <Star className="text-orange-400" size={20} />
          </div>
          <h3 className="text-lg font-bold text-white">별자리 활동</h3>
        </div>
        <button className="text-sm text-secondary-300 hover:text-secondary-200 font-medium transition-colors">
          전체 보기 →
        </button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-white/5 rounded-xl transition-all duration-300 group">
            <div className={`w-10 h-10 rounded-xl ${activity.bgColor} border ${activity.borderColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
              <activity.icon size={18} className={activity.color} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-sm font-semibold text-white group-hover:text-secondary-300 transition-colors">
                  {activity.user}
                </span>
                <span className="text-sm text-gray-300">{activity.action}</span>
              </div>
              <p className="text-sm text-secondary-300 mb-1 font-medium">{activity.target}</p>
              <p className="text-xs text-gray-400">{activity.time}</p>
            </div>
            
            {/* 실시간 표시 */}
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-gradient-to-r from-secondary-400 to-secondary-500 rounded-full pulse-glow"></div>
            </div>
          </div>
        ))}
      </div>

      {/* 더 많은 활동 보기 */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <button className="w-full text-sm text-secondary-300 hover:text-secondary-200 font-medium py-3 hover:bg-white/5 rounded-xl transition-all duration-300">
          <Zap className="inline-block mr-2" size={14} />
          더 많은 우주 활동 보기
        </button>
      </div>

      {/* 실시간 상태 */}
      <div className="mt-4 p-3 bg-gradient-to-r from-secondary-500/10 to-secondary-600/10 border border-secondary-400/30 rounded-xl">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-500 rounded-full pulse-glow"></div>
          <span className="text-sm text-green-300 font-medium">실시간 연결됨</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">우주 네트워크와 안정적으로 연결되어 있습니다</p>
      </div>
    </div>
  )
}

export default ConstellationActivity

