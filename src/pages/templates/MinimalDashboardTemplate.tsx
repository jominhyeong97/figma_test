import React from 'react'
import { useNavigate } from 'react-router-dom'
import MinimalLayout from '../../components/templates/MinimalLayout'

const MinimalDashboardTemplate: React.FC = () => {
  const navigate = useNavigate()

  return (
    <MinimalLayout>
      {/* 뒤로가기 버튼 */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/home')}
          className="bg-white text-gray-800 px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          템플릿 갤러리로
        </button>
      </div>

      {/* 템플릿 정보 */}
      <div className="fixed top-6 right-6 z-50">
        <div className="bg-white text-gray-800 px-6 py-3 rounded-lg shadow-lg">
          <span className="font-semibold">미니멀 대시보드</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* 헤더 */}
        <div className="mb-12">
          <h1 className="text-4xl font-light text-gray-900 mb-4">대시보드</h1>
          <p className="text-gray-600 text-lg">깔끔하고 심플한 디자인</p>
        </div>

        {/* 메인 컨텐츠 - 빈 영역 */}
        <div className="min-h-96 flex items-center justify-center">
          <div className="text-center">
            <div className="text-gray-500 text-lg">컨텐츠 영역</div>
          </div>
        </div>
      </div>
    </MinimalLayout>
  )
}

export default MinimalDashboardTemplate
