import React from 'react'
import { useNavigate } from 'react-router-dom'

const TemplateHomePage: React.FC = () => {
  const navigate = useNavigate()

  const templates = [
    {
      id: 1,
      name: "우주 테마 대시보드",
      description: "현재 구현된 우주 테마의 대시보드 디자인",
      route: "/",
      color: "from-purple-500 to-blue-600"
    },
    {
      id: 2,
      name: "미니멀 대시보드",
      description: "깔끔하고 심플한 미니멀 디자인",
      route: "/template/minimal-dashboard",
      color: "from-gray-100 to-gray-300"
    },
    {
      id: 3,
      name: "다크 모드 대시보드",
      description: "어두운 테마의 모던한 대시보드",
      route: "/template/dark-dashboard",
      color: "from-gray-800 to-gray-900"
    },
    {
      id: 4,
      name: "컬러풀 대시보드",
      description: "밝고 생동감 있는 컬러풀한 디자인",
      route: "/template/colorful-dashboard",
      color: "from-pink-400 to-orange-500"
    },
    {
      id: 5,
      name: "비즈니스 대시보드",
      description: "전문적이고 비즈니스 친화적인 디자인",
      route: "/template/business-dashboard",
      color: "from-blue-600 to-indigo-700"
    },
    {
      id: 6,
      name: "크리에이티브 대시보드",
      description: "창의적이고 독특한 디자인 요소들",
      route: "/template/creative-dashboard",
      color: "from-green-400 to-blue-500"
    },
    {
      id: 7,
      name: "Soft Pastel 대시보드",
      description: "부드럽고 세련된 파스텔 톤의 대시보드",
      route: "/template/soft-pastel-dashboard",
      color: "from-pink-200 to-purple-200"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* 헤더 */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            프로젝트 템플릿 관리
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            다양한 디자인 스타일의 대시보드 템플릿을 탐색하고 
            <br />프로젝트에 가장 적합한 디자인을 선택하세요
          </p>
        </div>

        {/* 템플릿 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group cursor-pointer"
              onClick={() => navigate(template.route)}
            >
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:scale-105">
                {/* 템플릿 미리보기 */}
                <div className={`h-32 bg-gradient-to-r ${template.color} rounded-xl mb-6 flex items-center justify-center`}>
                  <div className="text-white text-2xl font-bold">
                    템플릿 {template.id}
                  </div>
                </div>
                
                {/* 템플릿 정보 */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {template.name}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {template.description}
                </p>
                
                {/* 버튼 */}
                <div className="flex items-center justify-between">
                  <span className="text-blue-600 font-semibold">
                    템플릿 {template.id} 보기 →
                  </span>
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                    <svg className="w-4 h-4 text-blue-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 하단 정보 */}
        <div className="text-center py-8 mt-16 border-t border-gray-200">
          <p className="text-gray-500">
            각 템플릿을 클릭하여 상세 디자인을 확인하고 프로젝트에 적용해보세요
          </p>
        </div>
      </div>
    </div>
  )
}

export default TemplateHomePage
