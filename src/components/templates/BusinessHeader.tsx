import React, { useState } from 'react'
import { Search, Bell, User, Settings, Building2, TrendingUp } from 'lucide-react'

const BusinessHeader: React.FC = () => {
  const [searchVisible, setSearchVisible] = useState(false)

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        {/* 검색 */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSearchVisible(!searchVisible)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Search size={20} />
          </button>
          
          {searchVisible && (
            <div className="relative">
              <input
                type="text"
                placeholder="검색..."
                className="pl-4 pr-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* 우측 메뉴 */}
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <TrendingUp size={20} />
          </button>
          
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <Settings size={20} />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-bold text-gray-900">김비즈</p>
              <p className="text-xs text-gray-500">CEO</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default BusinessHeader
