import React from 'react'
import { 
  Plus, 
  Calendar, 
  FileText, 
  Users, 
  MessageSquare, 
  BarChart3,
  Rocket,
  Star,
  Zap
} from 'lucide-react'

const GalaxyStats: React.FC = () => {
  const quickActions = [
    {
      icon: Plus,
      label: '새 프로젝트',
      description: '우주 탐험 시작',
      color: 'from-blue-500 to-blue-600',
      glowColor: 'shadow-blue-500/25'
    },
    {
      icon: Calendar,
      label: '일정 추가',
      description: '미션 스케줄링',
      color: 'from-green-500 to-green-600',
      glowColor: 'shadow-green-500/25'
    },
    {
      icon: FileText,
      label: '문서 작성',
      description: '우주 로그 작성',
      color: 'from-purple-500 to-purple-600',
      glowColor: 'shadow-purple-500/25'
    },
    {
      icon: Users,
      label: '팀 초대',
      description: '탐험가 모집',
      color: 'from-orange-500 to-orange-600',
      glowColor: 'shadow-orange-500/25'
    }
  ]

  const recentMissions = [
    { icon: Rocket, label: '화성 기지 건설', time: '2시간 전', status: 'success' },
    { icon: Star, label: '별자리 매핑', time: '1일 전', status: 'progress' },
    { icon: Zap, label: '에너지 충전', time: '2일 전', status: 'completed' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'text-green-400'
      case 'progress': return 'text-yellow-400'
      case 'completed': return 'text-blue-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="card card-hover">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-secondary-500/20 to-secondary-600/20 rounded-lg border border-secondary-400/30">
          <Zap className="text-secondary-400" size={20} />
        </div>
        <h3 className="text-lg font-bold text-white">우주 제어실</h3>
      </div>
      
      {/* 빠른 작업 */}
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-300 mb-4">빠른 작업</h4>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-left group"
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform ${action.glowColor} shadow-lg`}>
                <action.icon size={16} className="text-white" />
              </div>
              <p className="text-sm font-medium text-white mb-1">{action.label}</p>
              <p className="text-xs text-gray-400">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* 최근 미션 */}
      <div className="border-t border-white/10 pt-4">
        <h4 className="text-sm font-semibold text-gray-300 mb-4">최근 미션</h4>
        <div className="space-y-3">
          {recentMissions.map((mission, index) => (
            <div key={index} className="flex items-center space-x-3 p-2 hover:bg-white/5 rounded-lg transition-colors group">
              <div className="w-8 h-8 bg-gradient-to-br from-secondary-500/20 to-secondary-600/20 rounded-lg flex items-center justify-center border border-secondary-400/30">
                <mission.icon size={14} className="text-secondary-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white group-hover:text-secondary-300 transition-colors">{mission.label}</p>
                <p className="text-xs text-gray-400">{mission.time}</p>
              </div>
              <div className={`w-2 h-2 rounded-full ${getStatusColor(mission.status)}`}></div>
            </div>
          ))}
        </div>
      </div>

      {/* 통계 요약 */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">12</p>
            <p className="text-xs text-gray-400">완료된 미션</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary-400">5</p>
            <p className="text-xs text-gray-400">진행 중</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GalaxyStats

