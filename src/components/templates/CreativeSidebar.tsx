import React from 'react'
import { Home, Folder, Users, Settings, BarChart3, Calendar, FileText, Bell, Palette, Sparkles, Brush } from 'lucide-react'

const CreativeSidebar: React.FC = () => {
  const menuItems = [
    { icon: Home, label: '대시보드', active: true, color: 'from-emerald-500 to-teal-500' },
    { icon: BarChart3, label: '분석', active: false, color: 'from-teal-500 to-cyan-500' },
    { icon: Folder, label: '프로젝트', active: false, color: 'from-cyan-500 to-blue-500' },
    { icon: Users, label: '팀', active: false, color: 'from-blue-500 to-indigo-500' },
    { icon: Calendar, label: '일정', active: false, color: 'from-indigo-500 to-purple-500' },
    { icon: FileText, label: '문서', active: false, color: 'from-purple-500 to-pink-500' },
    { icon: Brush, label: '창작', active: false, color: 'from-pink-500 to-rose-500' },
    { icon: Settings, label: '설정', active: false, color: 'from-gray-500 to-gray-600' },
  ]

  return (
    <div className="w-64 bg-gradient-to-b from-emerald-50 via-teal-50 to-cyan-50 border-r-4 border-emerald-200 min-h-screen">
      {/* 로고 */}
      <div className="p-6 border-b-4 border-emerald-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
            <Sparkles className="text-white" size={18} />
          </div>
          <div>
            <h1 className="text-xl font-black bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">Creative</h1>
            <p className="text-xs text-emerald-600 font-bold">Workspace</p>
          </div>
        </div>
      </div>

      {/* 메뉴 */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-left transition-all duration-300 ${
              item.active
                ? `bg-gradient-to-r ${item.color} text-white shadow-xl transform scale-105`
                : 'text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 hover:scale-105'
            }`}
          >
            <item.icon size={20} />
            <span className="font-black text-lg">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* 하단 사용자 정보 */}
      <div className="absolute bottom-0 w-64 p-4 border-t-4 border-emerald-200 bg-gradient-to-r from-emerald-100 to-teal-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
            <span className="text-white text-sm font-black">김</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-black text-emerald-800">김크리에이터</p>
            <p className="text-xs text-emerald-600 font-bold">아티스트</p>
          </div>
          <button className="p-2 text-emerald-600 hover:text-emerald-800 hover:bg-emerald-200 rounded-xl transition-all duration-300">
            <Bell size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreativeSidebar
