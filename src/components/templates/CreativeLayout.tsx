import React from 'react'
import CreativeSidebar from './CreativeSidebar'
import CreativeHeader from './CreativeHeader'

interface CreativeLayoutProps {
  children: React.ReactNode
}

const CreativeLayout: React.FC<CreativeLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="flex">
        <CreativeSidebar />
        <div className="flex-1 flex flex-col">
          <CreativeHeader />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default CreativeLayout
