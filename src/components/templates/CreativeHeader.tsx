import React, { useState } from 'react'
import { Search, Bell, User, Settings, Palette, Sparkles, Brush, Zap } from 'lucide-react'

const CreativeHeader: React.FC = () => {
  const [searchVisible, setSearchVisible] = useState(false)

  return (
    <header className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-4 shadow-2xl">
      <div className="flex items-center justify-between">
        {/* 검색 */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSearchVisible(!searchVisible)}
            className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-2xl transition-all duration-300 hover:scale-110"
          >
            <Search size={20} />
          </button>
          
          {searchVisible && (
            <div className="relative">
              <input
                type="text"
                placeholder="창작 검색..."
                className="pl-4 pr-4 py-3 bg-white/20 backdrop-blur-lg border-2 border-white/30 rounded-2xl text-white placeholder-white/70 focus:outline-none focus:ring-4 focus:ring-white/50 focus:border-transparent w-64 font-bold"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* 우측 메뉴 */}
        <div className="flex items-center space-x-4">
          <button className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-2xl transition-all duration-300 hover:scale-110 relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></span>
          </button>
          
          <button className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-2xl transition-all duration-300 hover:scale-110">
            <Brush size={20} />
          </button>
          
          <button className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-2xl transition-all duration-300 hover:scale-110">
            <Sparkles size={20} />
          </button>
          
          <button className="p-3 text-white/80 hover:text-white hover:bg-white/20 rounded-2xl transition-all duration-300 hover:scale-110">
            <Settings size={20} />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-xl">
              <User size={18} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-black text-white">김크리에이터</p>
              <p className="text-xs text-white/70 font-bold">아티스트</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default CreativeHeader
