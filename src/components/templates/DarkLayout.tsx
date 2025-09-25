import React from 'react'
import DarkSidebar from './DarkSidebar'
import DarkHeader from './DarkHeader'

interface DarkLayoutProps {
  children: React.ReactNode
}

const DarkLayout: React.FC<DarkLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-900">
      <div className="flex">
        <DarkSidebar />
        <div className="flex-1 flex flex-col">
          <DarkHeader />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default DarkLayout
