import React from 'react'
import { Home, Folder, Users, Settings, BarChart3, Calendar, FileText, Bell, Zap } from 'lucide-react'

const DarkSidebar: React.FC = () => {
  const menuItems = [
    { icon: Home, label: '대시보드', active: true },
    { icon: BarChart3, label: '분석', active: false },
    { icon: Folder, label: '프로젝트', active: false },
    { icon: Users, label: '팀', active: false },
    { icon: Calendar, label: '일정', active: false },
    { icon: FileText, label: '문서', active: false },
    { icon: Settings, label: '설정', active: false },
  ]

  return (
    <div className="w-64 bg-gray-900 border-r border-gray-800 min-h-screen">
      {/* 로고 */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Zap className="text-white" size={16} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">DarkMode</h1>
            <p className="text-xs text-gray-400">Dashboard</p>
          </div>
        </div>
      </div>

      {/* 메뉴 */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
              item.active
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* 하단 사용자 정보 */}
      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">김</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">김다크</p>
            <p className="text-xs text-gray-400">관리자</p>
          </div>
          <button className="p-1 text-gray-400 hover:text-white">
            <Bell size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default DarkSidebar
