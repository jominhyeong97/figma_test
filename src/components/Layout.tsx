import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen cosmic-bg">
      {/* 별빛 배경 */}
      <div className="star-field"></div>
      
      {/* 궤도 링들 */}
      <div className="orbit-ring w-96 h-96 top-20 left-20"></div>
      <div className="orbit-ring w-64 h-64 top-40 right-32"></div>
      <div className="orbit-ring w-80 h-80 bottom-40 left-1/4"></div>
      
      <div className="flex">
        <Sidebar />
        <div className="flex-1 flex flex-col relative z-10">
          <Header />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Layout
