import React, { useState } from 'react'
import { Search, Bell, User, Settings, Palette, Sparkles } from 'lucide-react'

const ColorfulHeader: React.FC = () => {
  const [searchVisible, setSearchVisible] = useState(false)

  return (
    <header className="px-6 py-4 shadow-lg" style={{ backgroundColor: '#d8a48f' }}>
      <div className="flex items-center justify-between">
        {/* 검색 */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="검색"
              className="pl-10 pr-4 py-2 rounded-lg focus:outline-none w-64"
              style={{ 
                backgroundColor: '#efebce', 
                border: '1px solid #a3a380',
                color: '#bb8588'
              }}
            />
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2" style={{ color: '#a3a380' }} />
          </div>
        </div>

        {/* 우측 메뉴 */}
        <div className="flex items-center space-x-4">
          <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/20" style={{ backgroundColor: '#efebce', border: '1px solid #a3a380' }}>
            <Bell size={16} style={{ color: '#a3a380' }} />
          </button>
          
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#d6ce93', border: '1px solid #a3a380' }}>
            <User size={16} style={{ color: '#bb8588' }} />
          </div>
        </div>
      </div>
    </header>
  )
}

export default ColorfulHeader
