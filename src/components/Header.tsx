import React from 'react'
import { Bell, Search, User, Moon, Sun, Rocket, Star, Zap, Palette } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Header: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [searchVisible, setSearchVisible] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="relative z-10 px-6 py-4">
      {/* 우주 배경 연장선 */}
      <div className="absolute inset-0 cosmic-bg"></div>
      <div className="star-field"></div>
      
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-lg flex items-center justify-center pulse-glow">
              <Rocket className="text-white" size={16} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">우주 제어실</h1>
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-400">
                <Star size={12} />
                <span>개인 우주 기지</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* 검색 토글 버튼 */}
          <button
            onClick={() => setSearchVisible(!searchVisible)}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white hover:text-secondary-300"
          >
            <Search size={20} />
          </button>
          
          {/* 검색창 (토글) */}
          {searchVisible && (
            <div className="relative animate-fade-in">
              <input
                type="text"
                placeholder="우주 검색..."
                className="pl-4 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent w-64 backdrop-blur-sm"
                autoFocus
              />
            </div>
          )}
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button className="p-2 rounded-lg hover:bg-white/10 transition-colors relative text-gray-300 hover:text-white">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-red-400 to-red-500 rounded-full pulse-glow"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center pulse-glow">
              <User size={18} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-white">김오빗</p>
              <p className="text-xs text-gray-400">우주 탐험가</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
