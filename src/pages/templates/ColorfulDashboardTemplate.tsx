import React from 'react'
import { useNavigate } from 'react-router-dom'
import ColorfulLayout from '../../components/templates/ColorfulLayout'

const ColorfulDashboardTemplate: React.FC = () => {
  const navigate = useNavigate()

  return (
    <ColorfulLayout>
      {/* 뒤로가기 버튼 */}
      <div className="fixed top-6 left-6 z-50">
        <button
          onClick={() => navigate('/home')}
          className="bg-[#22333B] text-[#EAE0D5] px-6 py-3 rounded-lg hover:bg-[#5E503F] transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl border border-[#C6AC8F]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          템플릿 갤러리로
        </button>
      </div>

      {/* 템플릿 정보 */}
      <div className="fixed top-6 right-6 z-50">
        <div className="bg-[#22333B] text-[#EAE0D5] px-6 py-3 rounded-lg shadow-lg border border-[#C6AC8F]">
          <span className="font-semibold">테스트 대시보드</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* 헤더 */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#bb8588' }}>
            테스트 대시보드
          </h1>
          <p className="text-lg font-medium" style={{ color: '#a3a380' }}>전문적이고 효율적인 비즈니스 솔루션</p>
        </div>

        {/* 메인 컨텐츠 - 세련된 대시보드 */}
        <div className="space-y-8">
          {/* 상단 통계 카드 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(187, 133, 136, 0.1)', borderColor: '#d6ce93' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#a3a380' }}>총 사용자</p>
                  <p className="text-3xl font-bold" style={{ color: '#bb8588' }}>2,847</p>
                  <p className="text-xs mt-1" style={{ color: '#d8a48f' }}>+12% 이번 주</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(214, 206, 147, 0.3)' }}>
                  <span className="text-2xl">👥</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(216, 164, 143, 0.1)', borderColor: '#d6ce93' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#a3a380' }}>활성 프로젝트</p>
                  <p className="text-3xl font-bold" style={{ color: '#bb8588' }}>156</p>
                  <p className="text-xs mt-1" style={{ color: '#d8a48f' }}>+8% 이번 주</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(214, 206, 147, 0.3)' }}>
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(214, 206, 147, 0.1)', borderColor: '#d6ce93' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#a3a380' }}>완료된 작업</p>
                  <p className="text-3xl font-bold" style={{ color: '#bb8588' }}>1,203</p>
                  <p className="text-xs mt-1" style={{ color: '#d8a48f' }}>+15% 이번 주</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(214, 206, 147, 0.3)' }}>
                  <span className="text-2xl">✅</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(163, 163, 128, 0.1)', borderColor: '#d6ce93' }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#a3a380' }}>성장률</p>
                  <p className="text-3xl font-bold" style={{ color: '#bb8588' }}>+24%</p>
                  <p className="text-xs mt-1" style={{ color: '#d8a48f' }}>이번 달</p>
                </div>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(214, 206, 147, 0.3)' }}>
                  <span className="text-2xl">📈</span>
                </div>
              </div>
            </div>
          </div>

          {/* 메인 차트 영역 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 p-8 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(187, 133, 136, 0.1)', borderColor: '#d6ce93' }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold" style={{ color: '#bb8588' }}>성과 분석</h3>
                <div className="flex gap-2">
                  <button className="px-3 py-1 rounded-lg text-sm" style={{ backgroundColor: '#d6ce93', color: '#bb8588' }}>7일</button>
                  <button className="px-3 py-1 rounded-lg text-sm" style={{ backgroundColor: 'rgba(214, 206, 147, 0.3)', color: '#a3a380' }}>30일</button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center rounded-lg border" style={{ backgroundColor: 'rgba(239, 235, 206, 0.5)', borderColor: '#d6ce93' }}>
                <p style={{ color: '#a3a380' }}>차트 영역</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(216, 164, 143, 0.1)', borderColor: '#d6ce93' }}>
                <h4 className="font-semibold mb-4" style={{ color: '#bb8588' }}>최근 활동</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#d6ce93' }}></div>
                    <span className="text-sm" style={{ color: '#a3a380' }}>새 프로젝트 생성</span>
                    <span className="text-xs ml-auto" style={{ color: '#d8a48f' }}>2분 전</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#d8a48f' }}></div>
                    <span className="text-sm" style={{ color: '#a3a380' }}>작업 완료</span>
                    <span className="text-xs ml-auto" style={{ color: '#d8a48f' }}>5분 전</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#efebce' }}></div>
                    <span className="text-sm" style={{ color: '#a3a380' }}>리뷰 요청</span>
                    <span className="text-xs ml-auto" style={{ color: '#d8a48f' }}>10분 전</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#d6ce93' }}></div>
                    <span className="text-sm" style={{ color: '#a3a380' }}>팀 초대</span>
                    <span className="text-xs ml-auto" style={{ color: '#d8a48f' }}>1시간 전</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-xl backdrop-blur-sm border shadow-lg" style={{ backgroundColor: 'rgba(214, 206, 147, 0.1)', borderColor: '#d6ce93' }}>
                <h4 className="font-semibold mb-4" style={{ color: '#bb8588' }}>빠른 작업</h4>
                <div className="space-y-2">
                  <button className="w-full text-left p-3 rounded-lg hover:bg-white/20 transition-colors border" style={{ backgroundColor: 'rgba(239, 235, 206, 0.3)', borderColor: '#d6ce93' }}>
                    <div className="font-medium text-sm" style={{ color: '#bb8588' }}>새 프로젝트</div>
                    <div className="text-xs" style={{ color: '#a3a380' }}>프로젝트를 생성하세요</div>
                  </button>
                  <button className="w-full text-left p-3 rounded-lg hover:bg-white/20 transition-colors border" style={{ backgroundColor: 'rgba(239, 235, 206, 0.3)', borderColor: '#d6ce93' }}>
                    <div className="font-medium text-sm" style={{ color: '#bb8588' }}>팀 초대</div>
                    <div className="text-xs" style={{ color: '#a3a380' }}>팀원을 초대하세요</div>
                  </button>
                  <button className="w-full text-left p-3 rounded-lg hover:bg-white/20 transition-colors border" style={{ backgroundColor: 'rgba(239, 235, 206, 0.3)', borderColor: '#d6ce93' }}>
                    <div className="font-medium text-sm" style={{ color: '#bb8588' }}>리포트 생성</div>
                    <div className="text-xs" style={{ color: '#a3a380' }}>성과 리포트를 만드세요</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ColorfulLayout>
  )
}

export default ColorfulDashboardTemplate