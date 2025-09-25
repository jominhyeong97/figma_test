import React from 'react'
import { useNavigate } from 'react-router-dom'
import BusinessLayout from '../../components/templates/BusinessLayout'

const BusinessDashboardTemplate: React.FC = () => {
  const navigate = useNavigate()

  return (
    <BusinessLayout>
      {/* 뒤로가기 버튼 */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/home')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          템플릿 갤러리로
        </button>
      </div>

      {/* 템플릿 정보 */}
      <div className="fixed top-6 right-6 z-50">
        <div className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          <span className="font-semibold">비즈니스 대시보드</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* 헤더 */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">비즈니스 대시보드</h1>
              <p className="text-gray-600 text-lg">전문적이고 비즈니스 친화적인 디자인</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                리포트 생성
              </button>
              <button className="px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                데이터 내보내기
              </button>
            </div>
          </div>
        </div>

        {/* 메인 컨텐츠 - 빈 영역 */}
        <div className="min-h-96 flex items-center justify-center">
          <div className="text-center">
            <div className="text-gray-500 text-lg">컨텐츠 영역</div>
          </div>
        </div>
      </div>
    </BusinessLayout>
  )
}

export default BusinessDashboardTemplate