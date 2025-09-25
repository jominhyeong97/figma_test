import React, { useState } from 'react'
import { Search, Bell, User, Settings, Moon, Sun } from 'lucide-react'

const DarkHeader: React.FC = () => {
  const [searchVisible, setSearchVisible] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  return (
    <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* 검색 */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSearchVisible(!searchVisible)}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Search size={20} />
          </button>
          
          {searchVisible && (
            <div className="relative">
              <input
                type="text"
                placeholder="검색..."
                className="pl-4 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* 우측 메뉴 */}
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
            <Settings size={20} />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-bold text-white">김다크</p>
              <p className="text-xs text-gray-400">관리자</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default DarkHeader
