import React from 'react'
import ColorfulSidebar from './ColorfulSidebar'
import ColorfulHeader from './ColorfulHeader'

interface ColorfulLayoutProps {
  children: React.ReactNode
}

const ColorfulLayout: React.FC<ColorfulLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#bb8588' }}>
      <div className="flex">
        <ColorfulSidebar />
        <div className="flex-1 flex flex-col">
          <ColorfulHeader />
          <main className="flex-1 p-6" style={{ backgroundColor: '#efebce' }}>
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default ColorfulLayout
