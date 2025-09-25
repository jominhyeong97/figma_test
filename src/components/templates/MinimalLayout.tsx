import React from 'react'
import MinimalSidebar from './MinimalSidebar'
import MinimalHeader from './MinimalHeader'

interface MinimalLayoutProps {
  children: React.ReactNode
}

const MinimalLayout: React.FC<MinimalLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <MinimalSidebar />
        <div className="flex-1 flex flex-col">
          <MinimalHeader />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default MinimalLayout
