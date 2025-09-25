import React from 'react'
import { FolderOpen, TrendingUp, Users, Calendar, MoreHorizontal } from 'lucide-react'

const ProjectOverview: React.FC = () => {
  const projects = [
    {
      id: 1,
      name: 'Orbit 플랫폼 개발',
      progress: 75,
      status: '진행중',
      team: ['김오빗', '박개발', '이디자인'],
      deadline: '2024-03-15',
      priority: 'high'
    },
    {
      id: 2,
      name: 'UI/UX 리뉴얼',
      progress: 45,
      status: '진행중',
      team: ['이디자인', '최기획'],
      deadline: '2024-02-28',
      priority: 'medium'
    },
    {
      id: 3,
      name: '마케팅 캠페인',
      progress: 90,
      status: '거의 완료',
      team: ['정영업', '김마케'],
      deadline: '2024-02-20',
      priority: 'low'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case '진행중': return 'text-blue-600 bg-blue-100'
      case '거의 완료': return 'text-green-600 bg-green-100'
      case '지연': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500'
      case 'medium': return 'border-l-yellow-500'
      case 'low': return 'border-l-green-500'
      default: return 'border-l-gray-500'
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <FolderOpen className="text-purple-600" size={20} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-dark-800">프로젝트 현황</h3>
            <p className="text-sm text-gray-600">진행 중인 프로젝트 3개</p>
          </div>
        </div>
        <button className="text-sm text-secondary-600 hover:text-secondary-700 font-medium">
          전체 보기
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`p-4 rounded-lg border-l-4 ${getPriorityColor(project.priority)} bg-white hover:shadow-md transition-all`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-medium text-dark-800 mb-1">{project.name}</h4>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{project.deadline}</span>
                  </div>
                </div>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreHorizontal size={16} className="text-gray-400" />
              </button>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600">진행률</span>
                <span className="font-medium text-dark-800">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-secondary-500 to-secondary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Users size={14} className="text-gray-400" />
                <div className="flex -space-x-1">
                  {project.team.slice(0, 3).map((member, index) => (
                    <div
                      key={index}
                      className="w-6 h-6 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-dark-800"
                    >
                      {member.charAt(0)}
                    </div>
                  ))}
                  {project.team.length > 3 && (
                    <div className="w-6 h-6 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-xs text-gray-600">
                      +{project.team.length - 3}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <TrendingUp size={14} />
                <span>좋은 페이스</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProjectOverview

