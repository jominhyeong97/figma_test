import React from 'react'
import { useNavigate } from 'react-router-dom'
import CreativeLayout from '../../components/templates/CreativeLayout'

const CreativeDashboardTemplate: React.FC = () => {
  const navigate = useNavigate()

  return (
    <CreativeLayout>
      {/* 뒤로가기 버튼 */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/home')}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          템플릿 갤러리로
        </button>
      </div>

      {/* 템플릿 정보 */}
      <div className="fixed top-6 right-6 z-50">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg">
          <span className="font-semibold">크리에이티브 대시보드</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* 헤더 */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">크리에이티브 스튜디오</h1>
          <p className="text-white/80 text-lg">무한한 상상력과 창의적인 아이디어</p>
        </div>

        {/* 메인 컨텐츠 - 빈 영역 */}
        <div className="min-h-96 flex items-center justify-center">
          <div className="text-center">
            <div className="text-white/60 text-lg">컨텐츠 영역</div>
          </div>
        </div>
      </div>
    </CreativeLayout>
  )
}

export default CreativeDashboardTemplate