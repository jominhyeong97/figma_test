import React from 'react'
import { 
  Home, 
  Calendar, 
  BarChart3, 
  Users, 
  MessageSquare, 
  FileText, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Star,
  Zap
} from 'lucide-react'
import { useState } from 'react'

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)

  const menuItems = [
    { icon: Home, label: '우주 대시보드', active: true },
    { icon: Calendar, label: '우주 일정', active: false },
    { icon: BarChart3, label: '미션 관리', active: false },
    { icon: Users, label: '탐험가 팀', active: false },
    { icon: MessageSquare, label: '우주 통신', active: false },
    { icon: FileText, label: '우주 로그', active: false },
    { icon: Settings, label: '우주 설정', active: false },
  ]

  return (
    <div className={`bg-dark-800/50 backdrop-blur-md border-r border-white/10 shadow-2xl transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl flex items-center justify-center pulse-glow">
                  <Rocket className="text-white" size={20} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full flex items-center justify-center">
                  <Star className="text-dark-800" size={8} />
                </div>
              </div>
              <div>
                <span className="font-bold text-xl text-white">Orbit</span>
                <p className="text-xs text-gray-400">우주 협업 플랫폼</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>
      </div>
      
      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
              item.active 
                ? 'bg-gradient-to-r from-secondary-500/20 to-secondary-600/20 text-secondary-300 border border-secondary-400/30 shadow-lg shadow-secondary-500/10' 
                : 'text-gray-300 hover:bg-white/10 hover:text-white hover:shadow-lg'
            }`}
          >
            <item.icon size={20} className={item.active ? 'text-secondary-400' : 'text-gray-400 group-hover:text-white'} />
            {!collapsed && (
              <span className="font-medium text-sm">
                {item.label}
              </span>
            )}
            {item.active && !collapsed && (
              <div className="ml-auto w-2 h-2 bg-gradient-to-r from-secondary-400 to-secondary-500 rounded-full pulse-glow"></div>
            )}
          </button>
        ))}
      </nav>

      {/* 우주 상태 표시 */}
      {!collapsed && (
        <div className="p-4 border-t border-white/10">
          <div className="p-3 bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-400/30 rounded-xl">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-500 rounded-full pulse-glow"></div>
              <span className="text-sm font-medium text-green-300">우주 연결됨</span>
            </div>
            <p className="text-xs text-gray-400">모든 시스템이 정상 작동 중</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Sidebar
