import React from 'react'
import { Home, Folder, Users, Settings, BarChart3, Calendar, FileText, Bell, Palette } from 'lucide-react'

const ColorfulSidebar: React.FC = () => {
  const menuItems = [
    { icon: Home, label: '홈', active: true },
    { icon: Calendar, label: '내 일정', active: false },
    { icon: Users, label: '채팅', active: false },
    { icon: FileText, label: '문서함', active: false },
    { icon: Folder, label: '프로젝트', active: false },
  ]

  return (
    <div className="w-64 min-h-screen" style={{ backgroundColor: '#a3a380' }}>
      {/* 로고 */}
      <div className="p-6 border-b" style={{ borderColor: '#d6ce93' }}>
        <div>
          <h1 className="text-lg font-bold mb-1" style={{ color: '#efebce' }}>Orbit 워크스페이스</h1>
          <p className="text-xs" style={{ color: '#d6ce93' }}>copyright © 2025 all rights</p>
        </div>
      </div>

      {/* 메뉴 */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-300 ${
              item.active ? 'shadow-lg' : ''
            }`}
            style={{
              backgroundColor: item.active ? '#d6ce93' : 'transparent',
              color: item.active ? '#bb8588' : '#efebce'
            }}
          >
            <item.icon size={18} />
            <span className="font-bold">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* 하단 스토리지 정보 */}
      <div className="absolute bottom-0 w-64 p-4 border-t" style={{ borderColor: '#d6ce93' }}>
        <div className="mb-3">
          <p className="text-sm font-medium mb-2" style={{ color: '#d6ce93' }}>스토리지 사용량</p>
          <div className="w-full h-1 rounded-full mb-1" style={{ backgroundColor: '#efebce' }}>
            <div className="h-full rounded-full" style={{ backgroundColor: '#d6ce93', width: '48%' }}></div>
          </div>
          <p className="text-xs" style={{ color: '#d6ce93' }}>4.8GB / 10GB</p>
        </div>
      </div>
    </div>
  )
}

export default ColorfulSidebar
