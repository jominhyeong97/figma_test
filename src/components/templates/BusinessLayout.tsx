import React from 'react'
import BusinessSidebar from './BusinessSidebar'
import BusinessHeader from './BusinessHeader'

interface BusinessLayoutProps {
  children: React.ReactNode
}

const BusinessLayout: React.FC<BusinessLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <BusinessSidebar />
        <div className="flex-1 flex flex-col">
          <BusinessHeader />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}

export default BusinessLayout
