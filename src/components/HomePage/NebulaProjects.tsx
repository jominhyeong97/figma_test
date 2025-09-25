import React from 'react'
import { FolderOpen, TrendingUp, Users, Calendar, MoreHorizontal, Rocket, Star, Zap } from 'lucide-react'

const NebulaProjects: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: 'Orbit 플랫폼 개발',
      progress: 75,
      status: '진행중',
      team: ['김오빗', '박개발', '이디자인'],
      deadline: '2024-03-15',
      priority: 'high',
      type: 'development',
      description: '우주 협업 플랫폼 구축'
    },
    {
      id: 2,
      name: 'UI/UX 리뉴얼',
      progress: 45,
      status: '진행중',
      team: ['이디자인', '최기획'],
      deadline: '2024-02-28',
      priority: 'medium',
      type: 'design',
      description: '우주 테마 디자인 시스템'
    },
    {
      id: 3,
      name: '마케팅 캠페인',
      progress: 90,
      status: '거의 완료',
      team: ['정영업', '김마케'],
      deadline: '2024-02-20',
      priority: 'low',
      type: 'marketing',
      description: '우주 탐험 마케팅'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case '진행중': return 'text-blue-400 bg-blue-500/10 border-blue-400/30'
      case '거의 완료': return 'text-green-400 bg-green-500/10 border-green-400/30'
      case '지연': return 'text-red-400 bg-red-500/10 border-red-400/30'
      default: return 'text-gray-400 bg-gray-500/10 border-gray-400/30'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-400'
      case 'medium': return 'border-l-yellow-400'
      case 'low': return 'border-l-green-400'
      default: return 'border-l-gray-400'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'development': return <Rocket className="text-blue-400" size={16} />
      case 'design': return <Star className="text-purple-400" size={16} />
      case 'marketing': return <Zap className="text-orange-400" size={16} />
      default: return <FolderOpen className="text-gray-400" size={16} />
    }
  }

  return (
    <div className="card card-hover">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-xl border border-purple-400/30">
            <FolderOpen className="text-purple-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">우주 프로젝트</h3>
            <p className="text-sm text-gray-300">진행 중인 미션 3개</p>
          </div>
        </div>
        <button className="text-sm text-secondary-300 hover:text-secondary-200 font-medium transition-colors">
          전체 보기 →
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`p-4 rounded-xl border-l-4 ${getPriorityColor(project.priority)} bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  {getTypeIcon(project.type)}
                  <h4 className="font-semibold text-white group-hover:text-secondary-300 transition-colors">
                    {project.name}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{project.description}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{project.deadline}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={14} />
                    <span>{project.team.length}명</span>
                  </div>
                </div>
              </div>
              
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <MoreHorizontal size={16} className="text-gray-400" />
              </button>
            </div>

            {/* 진행률 바 */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-300">미션 진행률</span>
                <span className="font-semibold text-white">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-secondary-500 to-secondary-600 h-2 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${project.progress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* 팀원들 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Users size={14} className="text-gray-400" />
                <div className="flex -space-x-2">
                  {project.team.slice(0, 3).map((member, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full border-2 border-dark-800 flex items-center justify-center text-xs font-bold text-white shadow-lg"
                    >
                      {member.charAt(0)}
                    </div>
                  ))}
                  {project.team.length > 3 && (
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full border-2 border-dark-800 flex items-center justify-center text-xs text-white shadow-lg">
                      +{project.team.length - 3}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <TrendingUp size={14} />
                <span>우주 속도</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 새 프로젝트 버튼 */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <button className="w-full py-3 bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 border border-secondary-400/30 rounded-xl text-secondary-300 font-medium hover:from-secondary-500/30 hover:to-secondary-600/30 transition-all duration-300">
          <Rocket className="inline-block mr-2" size={16} />
          새로운 우주 미션 시작
        </button>
      </div>
    </div>
  )
}

export default NebulaProjects

